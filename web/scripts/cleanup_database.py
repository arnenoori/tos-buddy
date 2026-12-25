import os
from supabase import create_client, Client
from dotenv import load_dotenv
import requests
from urllib.parse import urlsplit

# load environment variables from .env.local file
load_dotenv(dotenv_path='.env.local')

# retrieve environment variables
SUPABASE_URL = os.getenv('NEXT_PUBLIC_SUPABASE_URL')
SUPABASE_KEY = os.getenv('NEXT_PUBLIC_SUPABASE_ANON_KEY')

# check if the environment variables are loaded correctly
if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("Supabase URL and Key must be set in the .env.local file")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

def ensure_terms_of_service():
    """
    Ensures every website has an associated terms of service by running the crawler for the ones without.
    """
    response = supabase.table('websites').select('*').execute()
    websites = response.data
    
    for site in websites:
        # check if the website has an associated terms of service
        tos_response = supabase.table('terms_of_service').select('*').eq('website_id', site['id']).execute()
        tos_data = tos_response.data
        
        if not tos_data:
            # findTos adds the terms of service row itself, so a failed site is tried again on the next run
            url = site['url']
            # findTos files the terms under the bare address, so it would add them to another row than this one
            parts = urlsplit(url)
            if url != f"{parts.scheme}://{parts.netloc}":
                print(f"Skipping {url}: change it to {parts.scheme}://{parts.netloc} in the websites table first")
                continue
            payload = {'url': url}
            try:
                response = requests.post('http://localhost:3000/api/findTos', json=payload)
                if response.status_code != 200:
                    print(f"Error crawling {url}: {response.text}")
            except Exception as e:
                print(f"Error crawling {url}: {e}")

def main():
    """
    Main function to run the cleanup task.
    """
    ensure_terms_of_service()

if __name__ == '__main__':
    main()