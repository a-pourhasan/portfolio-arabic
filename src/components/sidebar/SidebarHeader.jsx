import { useState } from 'react';

import { Typography } from '@mui/material';
import { RandomReveal } from 'react-random-reveal';

import avatar from '../../assets/avatar.svg';
import { alphabetPersian } from '../../constants/alphabetPersian';
import ThemeActionButton from '../ThemeActionButton';
import { CustomAvatar } from '../common';
import SocialMedia from '../SocialMedia';

const SidebarHeader = () => {
  const [start, setStart] = useState(false);

  return (
    <>
      <ThemeActionButton />

      <CustomAvatar avatar={avatar} size={200} fallback="AP" />

      <Typography variant="h6" sx={{ mt: 1 }}>
        <RandomReveal
          isPlaying
          duration={2}
          characterSet={alphabetPersian}
          characters="أمير حسين بورحسن"
          onComplete={() => setStart(true)}
        />
      </Typography>

      {start && (
        <Typography variant="caption">
          <RandomReveal
            isPlaying
            duration={3}
            characterSet={alphabetPersian}
            characters="مُبرمج ومطوّر ويب"
          />
        </Typography>
      )}

      <SocialMedia />
    </>
  );
};

export default SidebarHeader;
