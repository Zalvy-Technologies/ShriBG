# Shribhuti Certificate Verification

Every credential issued by Shribhuti carries a verification ID and a verification hash. Both are printed on the issued document, encoded in its QR code, and resolvable on the public verification page.

## Verification Features

- **Verification ID**: Each certificate carries a credential ID in the format `SHR-2026-XXXX`.
- **Verification Hash**: Each certificate records a verification hash alongside its ID.
- **Public Verification Page**: Visit `/verify` and enter the certificate ID, or scan the credential QR code.
- **Verifiable Data Attributes**:
  - Certificate ID & Verification Hash
  - Student Full Name
  - Program / Specialization Title
  - Issue Date & Status
  - Issuer
  - Verified Skills Checklist

## For Employers

Employers can verify credentials programmatically using our API endpoint `POST /api/v1/ai/verify` or via the web verification page. The endpoint requires a SHA-256 hash and fails closed: when no matching record is found, the certificate is reported as not verified rather than assumed valid.
