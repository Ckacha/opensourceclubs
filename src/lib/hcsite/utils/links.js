// Decides where each link in the hackclub.com demo goes.
// The demo is only an example of the home page + clubs page, so only these links work:
//   "/"      -> the demo home page
//   "/clubs" -> the demo clubs page
//   https://apply.hackclub.com -> the real "start a club" form
//   https://clubs.hackclub.com/... -> the real Clubs platform (sign-in)
// Everything else (other pages, hackclub.com, Slack, forms, socials) returns undefined.
// An <a> with no href is not a link, so clicking it does nothing.
export function href(path) {
  if (path === "/") return "/";
  if (path === "/clubs" || path === "/clubs/") return "/clubs";
  if (path === "https://apply.hackclub.com") return path;
  if (path.startsWith("https://clubs.hackclub.com/")) return path;
  return undefined;
}
