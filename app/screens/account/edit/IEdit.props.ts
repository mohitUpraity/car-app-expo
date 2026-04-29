import { ImagePickerAsset } from 'expo-image-picker';

export interface IEditProps {
  selectImage: () => void;
  photo: ImagePickerAsset | undefined;
}
