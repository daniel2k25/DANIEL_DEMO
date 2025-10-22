# Gmail Automation Project

This project automates interactions with Gmail using Puppeteer. It allows users to log in to their Gmail accounts and fetch emails programmatically.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Contributing](#contributing)
- [License](#license)

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/gmail-automation.git
   ```
2. Navigate to the project directory:
   ```
   cd gmail-automation
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Create a `.env` file based on the `.env.example` file and fill in your Gmail credentials.
2. Run the automation script:
   ```
   npm start
   ```

## Configuration

The configuration settings can be found in the `src/config/index.ts` file. You can modify the Gmail credentials and Puppeteer options as needed.

## Running Tests

To run the tests, use the following command:
```
npm test
```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.