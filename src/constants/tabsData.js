import {
  ConnectWithoutContactRounded,
  FaceRounded,
  HomeRounded,
  TerminalRounded,
  TextSnippetRounded,
} from '@mui/icons-material';

const tabProps = (index) => {
  return {
    id: `sidebar-tab-${index}`,
    'aria-controls': `tabpanel-${index}`,
  };
};

export const tabsData = () => {
  return [
    { label: 'الصفحة الرئيسية', icon: <HomeRounded />, ...tabProps(0) },
    { label: 'نبذة عني', icon: <FaceRounded />, ...tabProps(1) },
    { label: 'سيرتي الذاتية', icon: <TextSnippetRounded />, ...tabProps(2) },
    { label: 'أعمالي', icon: <TerminalRounded />, ...tabProps(3) },
    {
      label: 'التواصل معي',
      icon: <ConnectWithoutContactRounded />,
      ...tabProps(4),
    },
  ];
};
