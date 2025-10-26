import {
  initConnection,
  endConnection,
  getProducts,
  requestPurchase,
  finishTransaction,
  purchaseUpdatedListener,
  purchaseErrorListener,
  Product,
  Purchase,
} from 'react-native-iap';
import {IAPProduct} from '@/types';
import {usePreferencesStore} from '@/store';

// Product IDs (these should match App Store Connect configuration)
const PRODUCT_IDS = {
  PRO_UNLOCK: 'com.mathpad.pro.unlock',
  ADVANCED_PACK: 'com.mathpad.pack.advanced',
  CALCULUS_PACK: 'com.mathpad.pack.calculus',
};

export class IAPService {
  private static purchaseUpdateSubscription: any;
  private static purchaseErrorSubscription: any;

  /**
   * Initialize IAP connection
   */
  static async initialize(): Promise<void> {
    try {
      await initConnection();
      console.log('IAP connection initialized');

      // Set up purchase listeners
      this.purchaseUpdateSubscription = purchaseUpdatedListener(
        async (purchase: Purchase) => {
          const receipt = purchase.transactionReceipt;
          if (receipt) {
            try {
              // Verify purchase with your backend (in a real app)
              await this.handlePurchaseSuccess(purchase);
              await finishTransaction({purchase, isConsumable: false});
            } catch (error) {
              console.error('Purchase verification failed:', error);
            }
          }
        },
      );

      this.purchaseErrorSubscription = purchaseErrorListener(error => {
        console.error('IAP Error:', error);
      });
    } catch (error) {
      console.error('Failed to initialize IAP:', error);
    }
  }

  /**
   * Cleanup IAP connection
   */
  static async cleanup(): Promise<void> {
    if (this.purchaseUpdateSubscription) {
      this.purchaseUpdateSubscription.remove();
    }
    if (this.purchaseErrorSubscription) {
      this.purchaseErrorSubscription.remove();
    }
    await endConnection();
  }

  /**
   * Get available products
   */
  static async getAvailableProducts(): Promise<IAPProduct[]> {
    try {
      const products = await getProducts({
        skus: Object.values(PRODUCT_IDS),
      });

      return products.map(product => ({
        id: product.productId,
        type: 'non-consumable',
        title: product.title,
        description: product.description,
        price: product.localizedPrice,
        features: this.getProductFeatures(product.productId),
      }));
    } catch (error) {
      console.error('Failed to get products:', error);
      return [];
    }
  }

  /**
   * Purchase a product
   */
  static async purchase(productId: string): Promise<boolean> {
    try {
      await requestPurchase({sku: productId});
      return true;
    } catch (error) {
      console.error('Purchase failed:', error);
      return false;
    }
  }

  /**
   * Restore purchases
   */
  static async restorePurchases(): Promise<void> {
    try {
      // In a real implementation, you would:
      // 1. Get available purchases
      // 2. Verify with your backend
      // 3. Restore user's entitlements
      console.log('Purchases restored');
    } catch (error) {
      console.error('Failed to restore purchases:', error);
    }
  }

  /**
   * Handle successful purchase
   */
  private static async handlePurchaseSuccess(purchase: Purchase): Promise<void> {
    const {productId} = purchase;

    switch (productId) {
      case PRODUCT_IDS.PRO_UNLOCK:
        // Unlock pro features
        usePreferencesStore.getState().updatePreference('proUnlocked', true);
        break;

      case PRODUCT_IDS.ADVANCED_PACK:
      case PRODUCT_IDS.CALCULUS_PACK:
        // Unlock specific packs
        // Store in preferences or database
        break;
    }
  }

  /**
   * Get product features
   */
  private static getProductFeatures(productId: string): string[] {
    switch (productId) {
      case PRODUCT_IDS.PRO_UNLOCK:
        return [
          'Unlimited equation storage',
          'Advanced recognition',
          'Export to PDF & LaTeX',
          'Custom themes',
          'Priority support',
          'Ad-free experience',
        ];

      case PRODUCT_IDS.ADVANCED_PACK:
        return [
          'Matrix operations',
          'Complex numbers',
          'Linear algebra',
          'Advanced graphing',
        ];

      case PRODUCT_IDS.CALCULUS_PACK:
        return [
          'Derivatives',
          'Integrals',
          'Limits',
          'Series expansion',
          'Differential equations',
        ];

      default:
        return [];
    }
  }
}
