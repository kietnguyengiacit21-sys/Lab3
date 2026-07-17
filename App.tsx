import React, {useState} from 'react';
import {BottomNavigation, PaperProvider} from 'react-native-paper';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons/static';

import ProductList from './Products/Products';
import ProductAdd from './Products/Product_Add';
import ProductSearch from './Products/Product_Search';
import ProductDetail from './Products/Product_Detail';

const App = () => {
  const [index, setIndex] = useState(0);

  const [routes] = useState([
    {
      key: 'products',
      title: 'Products',
      focusedIcon: 'format-list-bulleted',
      unfocusedIcon: 'format-list-bulleted',
    },
    {
      key: 'add',
      title: 'Add',
      focusedIcon: 'plus-circle',
      unfocusedIcon: 'plus-circle-outline',
    },
    {
      key: 'search',
      title: 'Search',
      focusedIcon: 'magnify',
      unfocusedIcon: 'magnify',
    },
    {
      key: 'detail',
      title: 'Detail',
      focusedIcon: 'information',
      unfocusedIcon: 'information-outline',
    },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    products: ProductList,
    add: ProductAdd,
    search: ProductSearch,
    detail: ProductDetail,
  });

  return (
    <SafeAreaProvider>
      <PaperProvider
        settings={{
          icon: props => <MaterialCommunityIcons {...props} />,
        }}>
        <BottomNavigation
          navigationState={{index, routes}}
          onIndexChange={setIndex}
          renderScene={renderScene}
          shifting={false}
        />
      </PaperProvider>
    </SafeAreaProvider>
  );
};

export default App;