import { useEffect, useState } from 'react';

import { useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import SwipeableViews from 'react-swipeable-views';

import MainLayout from '../layouts/MainLayout';
import { Sidebar } from '../components/sidebar';
import PagesContainer from './PagesContainer';
import { Page } from '../components/pages';
import SidebarContainer from './SidebarContainer';
import MainContext from '../context';
import { DrawerActionButton } from '../components/drawer';
import { Home, Resume, About, Projects, Contact } from '../pages';

function AppContainer() {
  const [pageNumber, setPageNumber] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mode, setMode] = useState();

  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));

  useEffect(() => {
    setMode('dark');
  }, []);

  useEffect(() => {
    if (isMdUp) {
      setDrawerOpen(false);
    }
  }, [isMdUp]);

  const handlePageNumber = (event, newPage) => {
    setPageNumber(newPage);
  };

  const handlePageChange = (index) => {
    setPageNumber(index);
  };

  const handleThemeChange = () => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  };

  return (
    <MainContext.Provider
      value={{
        pageNumber,
        handlePageNumber,
        handleThemeChange,
        drawerOpen,
        setDrawerOpen,
      }}
    >
      <MainLayout mode={mode}>
        <SidebarContainer>
          <Sidebar />
        </SidebarContainer>

        <DrawerActionButton />

        <PagesContainer>
          <SwipeableViews index={pageNumber} onChangeIndex={handlePageChange}>
            <Page pageNumber={pageNumber} index={0}>
              <Home pageTitle="معرض أعمال بورحسن | الصفحة الرئيسية" />
            </Page>
            <Page pageNumber={pageNumber} index={1}>
              <About pageTitle="محفظة أعمال بورحسن | نبذة عني" />
            </Page>
            <Page pageNumber={pageNumber} index={2}>
              <Resume pageTitle="محفظة أعمال بورحسن | سيرتي الذاتية" />
            </Page>
            <Page pageNumber={pageNumber} index={3}>
              <Projects pageTitle="محفظة أعمال بورحسن | أعمالي" />
            </Page>
            <Page pageNumber={pageNumber} index={4}>
              <Contact pageTitle="محفظة أعمال بورحسن | التواصل معي" />
            </Page>
          </SwipeableViews>
        </PagesContainer>
      </MainLayout>
    </MainContext.Provider>
  );
}

export default AppContainer;
