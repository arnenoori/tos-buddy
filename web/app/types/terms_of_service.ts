export interface TermsOfServiceRow {
    id: number;
    website_id: number | null;
    simplified_content: string | null;
    tos_url: string | null;
    file_path: string | null;
    created_at: string | null;
    updated_at: string | null;
    version: number | null;
}