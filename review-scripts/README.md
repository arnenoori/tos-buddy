# Test scripts of the review

Do not merge this branch. These are the scripts the reviewers used to try to break the combined pull request, kept for reference. One folder per reviewer; a folder ending in `-old` was for the code on `main`.

They are rough. Many hold fixed paths, ports and placeholder logins of the machine they ran on, so expect to adapt them. Use only local databases and local servers. `test-only-edits.patch` holds edits made to test the app. Some of them switch safety checks off, and some are fixes that are already in the pull request, so never apply one to real code.
