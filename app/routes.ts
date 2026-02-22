import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("example1", "routes/example1.tsx"),
  route("example2", "routes/example2.tsx"),
  route("example3", "routes/example3.tsx"),
  route("example4", "routes/example4.tsx"),
  route("example5", "routes/example5.tsx"),
] satisfies RouteConfig;
