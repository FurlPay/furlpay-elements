# Furlpay Elements

[![npm](https://img.shields.io/badge/npm-%40furlpay%2Felements-cb3837)](https://www.npmjs.com/package/@furlpay/elements)
[![CI](https://github.com/FurlPay/furlpay-elements/actions/workflows/ci.yml/badge.svg)](https://github.com/FurlPay/furlpay-elements/actions)
[![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE)

Embeddable React components for [Furlpay](https://furlpay.com) — accept
stablecoin payments without ever touching raw card data or private keys
(minimises your PCI-DSS and custody burden).

## Install

```bash
npm install @furlpay/elements
```

## FurlpayCheckoutButton

```tsx
import { FurlpayCheckoutButton } from "@furlpay/elements";

<FurlpayCheckoutButton
  amount={49.99}
  token="USDC"
  publishableKey="pk_test_..."
  onSuccess={({ transactionHash }) => console.log("paid:", transactionHash)}
  onError={(err) => console.error(err)}
/>;
```

Handles wallet connection and transaction signing; you just listen for
`onSuccess`.

## FurlpaySecureCardInput

Renders card credentials inside an isolated element so full PANs never enter
your DOM or state.

## License

MIT
