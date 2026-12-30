"use client";

import BrandFooter from "@/components/brand/BrandFooter";

interface FooterProps {
  onContactClick?: () => void;
}

// Compatibility wrapper: older public pages import `Footer`.
export function Footer(_props: FooterProps = {}) {
  return <BrandFooter />;
}

export default Footer;
