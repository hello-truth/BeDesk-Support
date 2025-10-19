import {ImageButton} from '@common/text-editor/menubar/image-button';

interface Props {
  diskPrefix?: string;
}
export function InsertInlineImageButton({
  diskPrefix = 'agent_reply_images',
}: Props) {
  return (
    <ImageButton
      size="xs"
      iconSize="sm"
      diskPrefix={diskPrefix}
      uploadType="brandingImages"
    />
  );
}
