import { SocialIcon } from 'react-social-icons';

interface CustomSocialIconProps {
  url: string;
  ariaLabel: string;
  network?: string;
}

function CustomSocialIcon({ url, ariaLabel, network }: CustomSocialIconProps) {
  return (
    <SocialIcon
      url={url}
      network={network}
      aria-label={ariaLabel}
      style={{ height: 30, width: 30, opacity: 0.7 }}
      bgColor="black"
    />
  );
}

export default CustomSocialIcon;
