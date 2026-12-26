export interface SocialLink {
  name: string;
  icon: string;
}

export const contactEmail = "lypheakdey42@gmail.com";

export const socialLinks: SocialLink[] = [
  {
    name: "Facebook",
    icon: "https://img.icons8.com/?size=100&id=WI60cLQ7XN0Q&format=png&color=FA5252",
  },
  {
    name: "Instagram",
    icon: "https://img.icons8.com/?size=100&id=DpOQ6G5p47f0&format=png&color=228BE6",
  },
  {
    name: "Twitter",
    icon: "https://img.icons8.com/?size=100&id=phOKFKYpe00C&format=png&color=40C057",
  },
  {
    name: "YouTube",
    icon: "https://img.icons8.com/?size=100&id=37326&format=png&color=228BE6",
  },
];

export const contactMessages = {
  emailSubject: (name: string) => `Portfolio message from ${name}`,
  emailBody: (name: string, email: string, message: string) =>
    [`Name: ${name}`, `Email: ${email}`, "", message].join("\n"),
};
