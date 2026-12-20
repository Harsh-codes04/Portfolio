export interface SocialLinks {
  githubUrl: string
  githubUsername: string
  linkedinUrl: string
  leetcodeUrl: string
  email: string
  resumeUrl: string
  resumeFileName: string
  /**
   * Set to `true` after placing your PDF at `public/resume.pdf`.
   * While `false`, the portfolio shows a clean non-broken pending state
   * so recruiters never hit a 404 or download an HTML fallback page.
   */
  resumeAvailable: boolean
}

export const socialLinks: SocialLinks = {
  githubUrl: 'https://github.com/harsh-codes04',
  githubUsername: 'harsh-codes04',
  linkedinUrl: 'https://www.linkedin.com/in/harsh-chendake-005859383/',
  // Add your exact LeetCode profile URL when ready (hidden automatically while "").
  leetcodeUrl: '',
  email: 'harshchendake143@gmail.com',
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Harsh_Chendake_Resume.pdf',
  resumeAvailable: false,
}

// Note: Personal mobile number from the PDFs is intentionally omitted here
// to protect privacy on a public GitHub-hosted portfolio.
