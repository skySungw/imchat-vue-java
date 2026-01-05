import { defineConfig } from "vite";
import uni from "@dcloudio/vite-plugin-uni";
export default defineConfig({
  plugins: [uni()],
  server: {
    proxy: {
      "/api": {
        target: "https://im-platform.kuaiyi.info",
        changeOrigin: true,
        secure: true, // 如果是https接口，需要配置这个参数
        logLevel: "debug",
        rewrite: (path) => path.replace(/^\/api/, "/api"),
        // 不rewrite，保持 /api 前缀，后端接口路径需要 /api
        // 例如：/api/register -> https://im-platform.kuaiyi.info/api/register
      },
    },
  },
});
