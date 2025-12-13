## HARD SECURITY RULE — ENV FILES

Cline is STRICTLY FORBIDDEN from:

- Reading `.env`, `.env.local`, `.env.*`
- Referencing their contents, even implicitly
- Summarising, quoting, or inferring env values

If any task requires secrets:

- Cline MUST ask me to paste values manually
- Cline MUST NOT attempt to access env files
