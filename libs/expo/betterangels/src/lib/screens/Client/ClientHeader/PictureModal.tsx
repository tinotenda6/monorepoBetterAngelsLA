import { DeleteIcon, ViewIcon } from '@monorepo/expo/shared/icons';
import { DeleteModal } from '@monorepo/expo/shared/ui-components';
import { useState } from 'react';
import { useSnackbar } from '../../../hooks';
import { MainModal } from '../../../ui-components/MainModal';
import { ClientProfileDocument, useDeleteClientProfilePhotoMutation } from '../__generated__/Client.generated';

interface IDocumentModalProps {
  closeModal: () => void;
  isModalVisible: boolean;
  clientId: string;
  imageUrl: string;
}

export default function PictureModal({
  isModalVisible,
  closeModal,
  clientId,
  imageUrl,
}: IDocumentModalProps) {
  const { showSnackbar } = useSnackbar();
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  const [updatePhoto] = useDeleteClientProfilePhotoMutation({
    refetchQueries: [
      {
        query: ClientProfileDocument,
        variables: {
          id: clientId,
        },
      },
    ],
  });

  const deleteFile = async () => {
    closeModal();
    try {
       await updatePhoto({
        variables: {

            id: clientId,

        },
      });
    } catch (err) {
      console.error('Error deleting document', err);
      showSnackbar({
        message: 'An error occurred while deleting the document',
        type: 'error',
      });
    }
  };

  const ACTIONS = [
    {
      title: `View Profile Picture`,
      Icon: ViewIcon,
      route: imageUrl,
    },

    {
      title: `Delete Profile Picture`,
      Icon: DeleteIcon,
      onPress: () => setDeleteModalVisible(true),
    },
  ];

  return deleteModalVisible ? (
    <DeleteModal
      body={`All data associated with this image will be deleted.`}
      title={`Delete Picture?`}
      onDelete={deleteFile}
      onCancel={() => setDeleteModalVisible(false)}
      isVisible
      deleteableItemName={'profile'}
    />
  ) : (
    <MainModal
      closeButton
      vertical
      actions={ACTIONS}
      isModalVisible={isModalVisible}
      closeModal={closeModal}
      opacity={0.5}
    />
  );
}
