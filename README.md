# tinyweb 🐥

a small library that provides a simple, **no-dependency**, **no-build** way to build web apps using [preact](https://preactjs.com/), [Lucide](https://lucide.dev/) and basic styles from [elbe](https://robbb.in/elbe).

tinyweb is designed to be used directly in the browser without any build steps. This allows you to quickly make changes by editing the production files. It is thus mainly intended for prototyping and small projects.

> 🚨 **Note:** This `README.md` file itself will also be served by your
> web server. You can delete it. Don't add sensitive information.

### usage

1. clone/fork this repository
2. just edit the `index.html`, `app.js`, and `style.css` files and serve them using a web server.
   > for local development, you can use tools like [vite](https://vitejs.dev/). (run `vite .`)

### building the library itself

if you want to modify the library itself, you can do so by:

1.  editing the [Bun](https://bun.sh/) project at `tinyweb/src`
2.  running `bun run ./tinyweb/src/build.js`

### contact

if you have questions or feedback regarding the library itself, feel free to reach out via [GitHub Issues](https://github.com/RobinNaumann/tinyweb).

Happy coding,<br>
yours, Robin
