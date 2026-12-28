/**
 * Represents the Groestlcoin network configuration.
 */
export const bitcoin = {
  /**
   * The message prefix used for signing Groestlcoin messages.
   */
  messagePrefix: '\x1CGroestlCoin Signed Message:\n',
  /**
   * The Bech32 prefix used for Groestlcoin addresses.
   */
  bech32: 'grs',
  /**
   * The BIP32 key prefixes for Groestlcoin.
   */
  bip32: {
    /**
     * The public key prefix for BIP32 extended public keys.
     */
    public: 0x0488b21e,
    /**
     * The private key prefix for BIP32 extended private keys.
     */
    private: 0x0488ade4,
  },
  /**
   * The prefix for Groestlcoin public key hashes.
   */
  pubKeyHash: 0x24,
  /**
   * The prefix for Groestlcoin script hashes.
   */
  scriptHash: 0x05,
  /**
   * The prefix for Groestlcoin Wallet Import Format (WIF) private keys.
   */
  wif: 0x80,
};
/**
 * Represents the regtest network configuration.
 */
export const regtest = {
  messagePrefix: '\x1CGroestlCoin Signed Message:\n',
  bech32: 'grsrt',
  bip32: {
    public: 0x043587cf,
    private: 0x04358394,
  },
  pubKeyHash: 0x6f,
  scriptHash: 0xc4,
  wif: 0xef,
};
/**
 * Represents the testnet network configuration.
 */
export const testnet = {
  messagePrefix: '\x1CGroestlCoin Signed Message:\n',
  bech32: 'tgrs',
  bip32: {
    public: 0x043587cf,
    private: 0x04358394,
  },
  pubKeyHash: 0x6f,
  scriptHash: 0xc4,
  wif: 0xef,
};
