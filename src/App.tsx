import React from 'react';
import { Layout } from 'tdesign-react';
import 'tdesign-react/esm/style/index.js';
import Header from './components/Header';
import ArticleContent from './components/ArticleContent';

const { Content } = Layout;

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Layout>
        <Header />
        <Content className="pt-16">
          <ArticleContent />
        </Content>
      </Layout>
    </div>
  );
}

export default App;