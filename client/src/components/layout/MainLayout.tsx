import React from 'react';
import {
  HomeOutlined,
  ShoppingCartOutlined,
  BarChartOutlined,
  UserOutlined,
  InboxOutlined,
  FileDoneOutlined,
  SettingOutlined,
  LogoutOutlined
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Breadcrumb, Layout, Menu, theme } from 'antd';

const { Header, Content, Footer, Sider } = Layout;

type MenuItem = Required<MenuProps>['items'][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem;
}

const items: MenuItem[] = [
  getItem('Dashboard', '1', <HomeOutlined />),
  getItem('Inventory', '2', <ShoppingCartOutlined />),
  getItem('Reports', '3', <BarChartOutlined />),
  getItem('Suppliers', '4', <UserOutlined />),
  getItem('Orders', '5', <InboxOutlined />),
  getItem('Manage Store', '6', <FileDoneOutlined />),
];

const App: React.FC = () => {
  // const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const currentYear = new Date().getFullYear();

  return (
    <Layout style={{ minHeight: '100vh', maxWidth: '1440px', margin: '0 auto' }}>
      <Sider theme="light" width={240}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '16px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', padding: '0 24px 24px' }}>
            <img src={"src/assets/icons/Logo.svg"} />
            <h1 style={{ color: '#1570EF', fontSize: '20px', paddingLeft: '12px' }}>Warey</h1>
          </div>
          <Menu
            mode="inline"
            defaultSelectedKeys={['1']}
            style={{ flex: 1, borderRight: 0 }}
            items={items}
          />

          <Menu
            mode="inline"
            selectable={false}
            style={{ borderRight: 0 }}
            items={[
              { key: 'settings', icon: <SettingOutlined />, label: 'Settings' },
              { key: 'logout', icon: <LogoutOutlined />, label: 'Log Out' },
            ]}
          />
        </div>
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }} />
        <Content style={{ margin: '0 16px' }}>
          <Breadcrumb style={{ margin: '8px 0' }} />
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            Bill is a cat.
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          Ant Design ©{currentYear} Created by Ant UED
        </Footer>
      </Layout>
    </Layout>
  );
};

export default App;
