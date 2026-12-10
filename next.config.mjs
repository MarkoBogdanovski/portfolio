import nextra from "nextra";

const withNextra = nextra({
  latex: true,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "wolverine-portfolio.s3.amazonaws.com",
        port: "",
        pathname: "/assets/**",
      },
    ],
  },
};

export default withNextra(nextConfig);
