import {useState} from 'react';
import * as ImagePicker from 'expo-image-picker';
import {IEditProps} from './IEdit.props';

export const useEdit = (): IEditProps => {
  const [photo, setPhoto] = useState<ImagePicker.ImagePickerAsset | any>(null);

  const selectImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0]);
    }
  };

  return {
    selectImage,
    photo,
  };
};
