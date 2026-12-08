# realmApi.js

A simple npm package for interacting with the Minecraft Bedrock Realms API. Get Realm information, manage settings, and interact with your Realms programmatically

## Installation

Install the package using npm:
```bash
npm install realmApi.js
```

## Usage

You can find usage examples in the `/examples` directory. You can also explore the source code to learn more about the available methods, structures, and how they work.

### Getting Started

First import or require the package:

```js
import RealmApi from "realmApi.js"
const realmApi = new RealmApi("/auth");
```
The `RealmApi` instance allows you to use the available methods to interact with Minecraft Bedrock Realms.

## Navigation

- **Source Code / GitHub Repository:** https://github.com/schle1m/realmApi.js/
- **Issues:** https://github.com/schle1m/realmApi.js/issues
Feel free to report bugs, suggest improvements or contribute to the project!

## Credits

Authentication is handled by [Prismarine Auth](https://github.com/PrismarineJS/prismarine-auth).
Some methods, logic, and API routes are based on or inspired by:
- [BedrockX](https://github.com/thejfkvis/BedrockX)
- [Prismarine Realms – Issue #34](https://github.com/PrismarineJS/prismarine-realms/issues/34)
- Other sources that may have been unintentionally omitted

## Notes

- This project is still under active development. Contributions, bug reports, and suggestions are always welcome!
- This is an unofficial wrapper and is **not