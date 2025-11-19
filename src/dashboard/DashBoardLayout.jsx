import { useDisclosure } from '@mantine/hooks';
import { AppShell,Group,Burger,Text } from '@mantine/core';
import Header from './header/Header';
import SideBar from './sideBar/SideBar';
import Main from './main/Main';
import { Outlet } from 'react-router-dom';
export function DashBoardLayout() {
  const [opened, { toggle }] = useDisclosure();

  return (
    <AppShell
      layout="alt"
      header={{ height: 60 }}
    //   footer={{ height: 60 }}
      navbar={{ width: 300, breakpoint: 'sm', collapsed: { mobile: !opened }, margin:0 , padding:0 }}
    //   aside={{ width: 300, breakpoint: 'md', collapsed: { desktop: false, mobile: true } }}
      padding="md"
    >
      <AppShell.Header >
        <Group h="100%" px="md">
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
         {/* \our writen */}
          <Header/>
        </Group>
      </AppShell.Header>
      <AppShell.Navbar p="md">
        <Group>
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          {/* \our writen */}
          <SideBar/>
        </Group>
      </AppShell.Navbar>
      <AppShell.Main>
       {/* our written */}
        <Outlet/>
      </AppShell.Main>
      {/* <AppShell.Aside p="md">Aside</AppShell.Aside> */}
      {/* <AppShell.Footer p="md">Footer</AppShell.Footer> */}
    </AppShell>
  );
}
//AppShell examples | Mantine