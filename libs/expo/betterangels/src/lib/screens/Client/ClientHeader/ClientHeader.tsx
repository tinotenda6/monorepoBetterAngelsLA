import {
  GlobeIcon,
  LocationDotIcon,
  UserIcon,
} from '@monorepo/expo/shared/icons';
import { Colors, Spacings } from '@monorepo/expo/shared/static';
import {
  Avatar,
  TextMedium,
  TextRegular,
} from '@monorepo/expo/shared/ui-components';
import { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { enumDisplayLanguage } from '../../../static/enumDisplayMapping';
import { ClientProfileQuery } from '../__generated__/Client.generated';
import { ClientCaseManager } from './ClientCaseManager';
import PictureModal from './PictureModal';

interface IClientHeaderProps {
  client: ClientProfileQuery['clientProfile'] | undefined;
}

export function ClientHeader(props: IClientHeaderProps) {
  const { client } = props;
  const [selectedDocument, setSelectedDocument] = useState(false);
  const onPressButton = () => {
    // Alert.alert('You tapped the button!');
    setSelectedDocument(true);
  };

  return (
    <View
      style={{
        paddingHorizontal: Spacings.sm,
        backgroundColor: Colors.WHITE,
        paddingVertical: Spacings.md,
        gap: Spacings.xs,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: Spacings.xxs,
        }}
      >
        <TouchableOpacity
          accessibilityLabel="Close button"
          accessibilityHint="Double tap to close the modal"
          onPress={onPressButton}
        >
          <Avatar
            mr="xs"
            size="xl"
            imageUrl={client?.profilePhoto?.url}
            accessibilityLabel={`client's profile photo`}
            accessibilityHint={`client's profile photo`}
          />
        </TouchableOpacity>
        <TextMedium size="lg">
          {client?.firstName} {client?.lastName}{' '}
          {client?.nickname && `(${client.nickname})`}
        </TextMedium>
      </View>
      <View
        style={{ flexDirection: 'row', alignItems: 'center', gap: Spacings.xs }}
      >
        {client?.preferredLanguage && (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: Spacings.xxs,
            }}
          >
            <GlobeIcon color={Colors.PRIMARY_EXTRA_DARK} />
            <TextRegular>
              {enumDisplayLanguage[client.preferredLanguage]}
            </TextRegular>
          </View>
        )}
        {client?.pronouns && (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: Spacings.xxs,
            }}
          >
            <UserIcon color={Colors.PRIMARY_EXTRA_DARK} />

            <TextRegular>{client.displayPronouns}</TextRegular>
          </View>
        )}
      </View>
      <ClientCaseManager client={client} />
      {client?.residenceAddress && (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: Spacings.xxs,
          }}
        >
          <LocationDotIcon color={Colors.PRIMARY_EXTRA_DARK} />
          <TextRegular>{client.residenceAddress}</TextRegular>
        </View>
      )}

      {client?.profilePhoto && (
        <PictureModal
          isModalVisible={!!selectedDocument}
          closeModal={() => setSelectedDocument(false)}
          clientId={client?.id}
          imageUrl={client?.profilePhoto?.url}
        />
      )}
    </View>
  );
}
