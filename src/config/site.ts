export const siteConfig = {
  name: 'StarLab',
  title: 'StarLab — 在代码的宇宙中探索无限可能',
  description: '全栈工程师 · 开源探索者 · 技术记录者',
  author: '尚龙泽',
  tagline: '全栈工程师 · 开源探索者 · 技术记录者',
  bio: '热爱 Web 技术、AI 应用与系统设计，专注于构建高质量 Web 应用与开源项目。',
  githubUsername: import.meta.env.GITHUB_USERNAME ?? 'ze020829',
  yearsExperience: 6,
  links: {
    github: 'https://github.com/ze020829',
    email: 'mailto:ze020829@example.com',
    twitter: 'https://twitter.com/ze020829',
  },
  excludeRepos: ['ze020829.github.io', 'starlab'],
  featuredProjectCount: 4,
} as const;
