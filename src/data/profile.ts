// 보여 주기용 더미 데이터입니다. 실제 내용으로 바꿔 주세요.

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  // 화면에 최대 176px로 표시되므로 같은 크기로 받습니다.
  imageUrl: "https://placehold.co/176x176/orange/white",
};

export const links: LinkItem[] = [
  { id: "github", title: "🔵 깃허브", url: "https://github.com/clclco" },
  { id: "blog", title: "🟩 블로그", url: "https://naver.com" },
  { id: "email", title: "🔺 이메일", url: "mailto:clclco@clclco.com" },
];
