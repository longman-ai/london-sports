import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Do not transmit paths or query strings through referrer headers.
  async headers(){return [{source:"/:path*",headers:[{key:"Referrer-Policy",value:"strict-origin"}]}]}
};

export default nextConfig;
