<script lang="ts">
	import * as Layout from '@/components/layout';
	import * as Card from '@/components/ui/card';
	import { t } from '@/translations';
	import Avatar from './avatar.svelte';
	import ProfileItem from './profile-item.svelte';
	import Email from './email.svelte';
	import Name from './name.svelte';
	import Password from './password.svelte';
</script>

<Layout.Content title={$t('profile.title')}>
	<Card.Root>
		<Card.Content class="grid gap-4 md:grid-cols-2">
			<ProfileItem
				title={$t('profile.avatar.title')}
				description={$t('profile.avatar.description')}
			>
				<Avatar />
			</ProfileItem>
			<ProfileItem title={$t('profile.email.title')} description={$t('profile.email.description')}>
				<Email />
			</ProfileItem>
			<ProfileItem title={$t('profile.name.title')} description={$t('profile.name.description')}>
				<Name />
			</ProfileItem>
			<ProfileItem
				title={$t('profile.password.title')}
				description={$t('profile.password.description')}
			>
				<Password />
			</ProfileItem>
			<ProfileItem title={$t('profile.service')} description={$t('profile.serviceDescription')}>
				<div class="w-2/3 rounded-md border p-2 text-muted-foreground">31 Dec 2025</div>
			</ProfileItem>
		</Card.Content>
	</Card.Root>
</Layout.Content>
