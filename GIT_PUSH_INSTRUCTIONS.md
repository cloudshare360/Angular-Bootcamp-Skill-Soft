# How to Push Local Folder Content to a GitHub Repository

This document records the steps used to push all content from the local folder to:

https://github.com/cloudshare360/Angular-Bootcamp-Skill-Soft.git

## Prerequisites

- Git installed (`git --version`)
- GitHub account authenticated (e.g., via `gh auth login`)
- A target GitHub repository URL

## Steps

1. **Verify the current folder**

   ```bash
   pwd
   ls -la
   ```

2. **Check if already a Git repository**

   ```bash
   git status
   ```

   If not a Git repo, initialize one:

   ```bash
   git init
   ```

3. **Add the remote repository**

   ```bash
   git remote add origin https://github.com/cloudshare360/Angular-Bootcamp-Skill-Soft.git
   git remote -v
   ```

4. **Fetch existing remote content (if any)**

   ```bash
   git fetch origin
   ```

5. **Create/switch to the main branch**

   ```bash
   git checkout -b main
   ```

6. **Stage all files**

   ```bash
   git add -A
   ```

7. **Commit the changes**

   ```bash
   git commit -m "Add all content"
   ```

8. **Pull remote changes (if remote has content) allowing unrelated histories**

   ```bash
   git pull origin main --allow-unrelated-histories --no-rebase --no-edit
   ```

9. **Push to the remote repository**

   ```bash
   git push origin main
   ```

## Notes

- If the remote repository is empty, skip step 8.
- Use a `.gitignore` file to exclude files like `.DS_Store` if desired.
- Ensure Git user identity is configured:

  ```bash
  git config --global user.name "Your Name"
  git config --global user.email "your.email@example.com"
  ```
