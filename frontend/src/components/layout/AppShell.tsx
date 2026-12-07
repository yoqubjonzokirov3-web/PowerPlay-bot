'use client';

import { useCallback, useEffect, useState, type ComponentType } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CartScreen from '@/components/features/cart/CartScreen';
import CatalogScreen from '@/components/features/catalog/CatalogScreen';
import HomeScreen from '@/components/features/home/HomeScreen';
import InfoScreen from '@/components/features/info/InfoScreen';
import Onboarding from '@/components/features/onboarding/Onboarding';
import ProductSheet from '@/components/features/product/ProductSheet';
import ProfileScreen from '@/components/features/profile/ProfileScreen';
import StoryViewer from '@/components/features/stories/StoryViewer';
import Toast from '@/components/ui/Toast';
import { cloudGet, cloudSet, useBackButton } from '@/hooks/useTelegram';
import type { Tab } from '@/lib/types';
import { storage } from '@/lib/utils';
import { useAddressStore } from '@/store/addressStore';
import { useLang } from '@/store/langStore';
import { useShopStore } from '@/store/shopStore';
import { useUiStore } from '@/store/uiStore';
import BottomNavigation from './BottomNavigation';
import Splash from './Splash';

const ONBOARDED_KEY = 'pp_onboarded';

const SCREENS: Record<Tab, ComponentType> = {
  home: HomeScreen,
  catalog: CatalogScreen,
  cart: CartScreen,
  info: InfoScreen,
  profile: ProfileScreen,
};

/** Mini App: onboarding (bir marta) → do'kon */
export default function AppShell() {
  const lang = useLang();
  const [onboarded, setOnboarded] = useState<boolean | null>(() => (storage.get(ONBOARDED_KEY, false) ? true : null));

  useEffect(() => {
    const { load, loadAccount } = useShopStore.getState();
    load();
    loadAccount();
    useAddressStore.getState().syncFromCloud();
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (onboarded !== null) return;
    cloudGet(ONBOARDED_KEY).then((v) => setOnboarded(v === '1'));
  }, [onboarded]);

  const finishOnboarding = () => {
    storage.set(ONBOARDED_KEY, true);
    cloudSet(ONBOARDED_KEY, '1');
    setOnboarded(true);
  };

  return (
    <div className="tma">
      <AnimatePresence mode="wait">
        {onboarded === null ? (
          <Splash key="splash" />
        ) : onboarded ? (
          <motion.div key="shop" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Shop />
          </motion.div>
        ) : (
          <motion.div key="onboarding" exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.25 }}>
            <Onboarding onDone={finishOnboarding} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Shop() {
  const tab = useUiStore((s) => s.tab);
  const setTab = useUiStore((s) => s.setTab);
  const activeProduct = useUiStore((s) => s.activeProduct);
  const closeProduct = useUiStore((s) => s.closeProduct);
  const storyOpen = useUiStore((s) => s.activeStory !== null);
  const closeStory = useUiStore((s) => s.closeStory);
  const catalogDeep = useUiStore((s) => s.catalogCategory !== null);
  const catalogBack = useUiStore((s) => s.catalogBack);
  const Screen = SCREENS[tab] ?? HomeScreen;

  const onBack = useCallback(() => {
    if (storyOpen) return closeStory();
    if (activeProduct) return closeProduct();
    if (tab === 'catalog' && catalogDeep) return catalogBack();
    setTab('home');
  }, [storyOpen, activeProduct, tab, catalogDeep, closeStory, closeProduct, catalogBack, setTab]);

  useBackButton(storyOpen || activeProduct || tab !== 'home' ? onBack : null);

  return (
    <div className="mx-auto min-h-[100dvh] max-w-[480px] bg-white">
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
        >
          <Screen />
        </motion.main>
      </AnimatePresence>
      <BottomNavigation />
      <ProductSheet />
      <StoryViewer />
      <Toast />
    </div>
  );
}
