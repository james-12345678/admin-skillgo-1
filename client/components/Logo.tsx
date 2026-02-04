interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Logo({ size = "md", className = "" }: LogoProps) {
  const sizeMap = {
    sm: "h-8",
    md: "h-10",
    lg: "h-16",
  };

  return (
    <img
      src="https://cdn.builder.io/api/v1/image/assets%2F63f0fad76dbf486e807ba9ade1f63269%2F732dfb07a72a4b769881ce4b4cb07b9f?format=webp&width=800&height=1200"
      alt="SkillGo"
      className={`${sizeMap[size]} object-contain ${className}`}
    />
  );
}
