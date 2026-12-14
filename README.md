## Environment Variables

To run the project locally, create a `.env` file in the project root and configure the following environment variables:

| Variable | Value | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `https://fe-api.hexorix.net` | Backend API base URL |
| `VITE_TURNSTILE_SITE_KEY` | `0x4AAAAAAD2afhopHDAitl2c` | Cloudflare Turnstile public site key |
| `HF_TOKEN` | Your Hugging Face API token | Required for Hugging Face API access |

### Setup

1. Clone the repository.
2. Create a `.env` file in the project root.
3. Add the required environment variables.
4. Replace `Your Hugging Face API token` with your own token, obtained from [Hugging Face Settings](https://huggingface.co/settings/tokens).
5. Install dependencies and start the development server.

### Hugging Face API Configuration

The Hugging Face token is a private credential. Keep it secure and never commit your `.env` file to GitHub.

For the deployed version, configure `HF_TOKEN` in your Netlify environment variables instead of placing it in frontend code.

**Security Note:** Never expose private API tokens in client-side code or public repositories.
