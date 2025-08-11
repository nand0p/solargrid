# GitHub Setup Instructions for SolarGrid Solutions

## SSH Deploy Key Setup

### 1. SSH Public Key
Copy the following SSH public key to add as a GitHub deploy key:

```
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIINdUoOUVFZVP0gN9wsr6YbfRy6gBakma4jWydHi42MA solargrid-solutions-deploy-key
```

### 2. Adding Deploy Key to GitHub Repository

1. **Go to your GitHub repository** (create one if you haven't already)
2. **Navigate to Settings** → **Deploy keys**
3. **Click "Add deploy key"**
4. **Fill in the details:**
   - **Title**: `SolarGrid Solutions Deploy Key`
   - **Key**: Paste the SSH public key from above
   - **Allow write access**: ✅ Check this box (required for pushing)
5. **Click "Add key"**

### 3. Configure Git Remote with SSH

```bash
# If you haven't created a GitHub repository yet, create one first
# Then add it as the remote origin:

git remote add origin git@github.com:YOUR_USERNAME/solar-grid-solutions.git

# Or if you already have a remote, update it to use SSH:
git remote set-url origin git@github.com:YOUR_USERNAME/solar-grid-solutions.git
```

### 4. SSH Configuration

The SSH key has been saved to `~/.ssh/github_deploy_key`. To use it automatically with GitHub:

```bash
# Add to SSH config
cat >> ~/.ssh/config << EOF
Host github.com
    HostName github.com
    User git
    IdentityFile ~/.ssh/github_deploy_key
    IdentitiesOnly yes
EOF
```

### 5. Test SSH Connection

```bash
ssh -T git@github.com
```

You should see a message like: "Hi USERNAME! You've successfully authenticated, but GitHub does not provide shell access."

### 6. Push to GitHub

```bash
# Push your code to GitHub
git push -u origin master

# Or if your default branch is main:
git push -u origin main
```

## Repository Structure for GitHub

Your repository should include:

```
solar-grid-solutions/
├── src/                    # React source code
├── public/                 # Public assets
├── terraform/              # Infrastructure as Code
├── dist/                   # Built website (generated)
├── node_modules/           # Dependencies (gitignored)
├── package.json            # Project dependencies
├── README.md               # Project documentation
├── deploy.sh               # Deployment script
└── .gitignore              # Git ignore rules
```

## GitHub Actions CI/CD (Optional)

You can set up automated deployment using GitHub Actions. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy SolarGrid Solutions

on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Build website
      run: npm run build
    
    - name: Configure AWS credentials
      uses: aws-actions/configure-aws-credentials@v2
      with:
        aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
        aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
        aws-region: us-west-2
    
    - name: Deploy to S3
      run: |
        aws s3 sync dist/ s3://${{ secrets.S3_BUCKET_NAME }} --delete
    
    - name: Invalidate CloudFront
      run: |
        aws cloudfront create-invalidation --distribution-id ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }} --paths "/*"
```

## Security Notes

1. **Deploy Key Scope**: The deploy key only has access to this specific repository
2. **Write Access**: Only enable write access if you need to push from automated systems
3. **Key Rotation**: Regularly rotate deploy keys for security
4. **Environment Variables**: Store sensitive data (AWS keys, etc.) in GitHub Secrets

## Troubleshooting

### Permission Denied (publickey)
- Ensure the deploy key is added to the repository
- Check that "Allow write access" is enabled
- Verify SSH config is correct

### Repository Not Found
- Check the repository URL
- Ensure you have access to the repository
- Verify the deploy key is added

### Push Rejected
- Ensure "Allow write access" is enabled on the deploy key
- Check if the repository has branch protection rules

## Next Steps

1. Create a GitHub repository for your project
2. Add the deploy key using the instructions above
3. Push your code to GitHub
4. Set up automated deployment (optional)
5. Configure domain and SSL certificates
6. Deploy infrastructure using Terraform

For more information, see the main README.md file.

