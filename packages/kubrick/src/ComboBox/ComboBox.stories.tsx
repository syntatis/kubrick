import type { Meta, StoryObj } from '@storybook/react-vite';
import type { Key } from 'react-aria-components';
import { useState } from 'react';
import { useAsyncList } from 'react-stately';
import { ComboBox, ComboBoxProps } from './ComboBox';
import { ComboBoxItem } from './ComboBoxItem';
import { ComboBoxSection } from './ComboBoxSection';

type ExampleProps = Omit<ComboBoxProps, 'children' | 'defaultItems' | 'items'>;

interface Language {
	id: string;
	name: string;
	native: string;
}

interface LanguageSection {
	id: string;
	items: Array<Language>;
	name: string;
}

const languages: Array<Language> = [
	{ id: 'af', name: 'Afrikaans', native: 'Afrikaans' },
	{ id: 'ar', name: 'Arabic', native: 'العربية' },
	{ id: 'de_DE', name: 'German', native: 'Deutsch' },
	{ id: 'en_GB', name: 'English (UK)', native: 'English (UK)' },
	{ id: 'en_US', name: 'English (United States)', native: 'English (US)' },
	{ id: 'es_ES', name: 'Spanish', native: 'Español' },
	{ id: 'fr_FR', name: 'French', native: 'Français' },
	{ id: 'id_ID', name: 'Indonesian', native: 'Bahasa Indonesia' },
	{ id: 'it_IT', name: 'Italian', native: 'Italiano' },
	{ id: 'ja', name: 'Japanese', native: '日本語' },
	{ id: 'nl_NL', name: 'Dutch', native: 'Nederlands' },
	{ id: 'pt_BR', name: 'Portuguese (Brazil)', native: 'Português do Brasil' },
	{ id: 'ru_RU', name: 'Russian', native: 'Русский' },
	{ id: 'zh_CN', name: 'Chinese (China)', native: '简体中文' },
];
const DynamicItemsExample = (props: ExampleProps) => (
	<ComboBox {...props} defaultItems={languages}>
		{(language: Language) => <ComboBoxItem>{language.name}</ComboBoxItem>}
	</ComboBox>
);
const DynamicSectionsExample = (props: ExampleProps) => {
	const sections: Array<LanguageSection> = [
		{ id: 'installed', items: languages.slice(0, 3), name: 'Installed' },
		{ id: 'available', items: languages.slice(3), name: 'Available' },
	];

	return (
		<ComboBox {...props} defaultItems={sections}>
			{(section: LanguageSection) => (
				<ComboBoxSection items={section.items} title={section.name}>
					{(language: Language) => <ComboBoxItem>{language.name}</ComboBoxItem>}
				</ComboBoxSection>
			)}
		</ComboBox>
	);
};
const ItemDescriptionExample = (props: ExampleProps) => (
	<ComboBox {...props} defaultItems={languages}>
		{(language: Language) => (
			<ComboBoxItem description={language.native} textValue={language.name}>
				{language.name}
			</ComboBoxItem>
		)}
	</ComboBox>
);
const ControlledExample = (props: ExampleProps) => {
	const [selectedKey, setSelectedKey] = useState<Key | null>('id_ID');

	return (
		<>
			<ComboBox
				{...props}
				defaultItems={languages}
				onSelectionChange={setSelectedKey}
				selectedKey={selectedKey}
			>
				{(language: Language) => <ComboBoxItem>{language.name}</ComboBoxItem>}
			</ComboBox>
			<p>Selected: {selectedKey ?? '(none)'}</p>
		</>
	);
};
const AsyncLoadingExample = (props: ExampleProps) => {
	const list = useAsyncList<Language>({
		async load({ filterText, signal }) {
			await new Promise((resolve) => setTimeout(resolve, 400));

			if (signal.aborted) {
				return { items: [] };
			}

			const query = (filterText ?? '').toLowerCase();

			return {
				items: languages.filter((language) =>
					language.name.toLowerCase().includes(query)
				),
			};
		},
	});

	return (
		<ComboBox
			{...props}
			allowsEmptyCollection
			description={list.isLoading ? 'Loading…' : undefined}
			inputValue={list.filterText}
			items={list.items}
			onInputChange={list.setFilterText}
			renderEmptyState={() => 'No languages found.'}
		>
			{(language: Language) => <ComboBoxItem>{language.name}</ComboBoxItem>}
		</ComboBox>
	);
};
const meta: Meta<typeof ComboBox> = {
	args: {
		label: 'Site Language',
		name: 'site_language',
		placeholder: 'Search languages…',
	},
	argTypes: {
		allowsCustomValue: {
			control: 'boolean',
		},
		description: {
			control: 'text',
		},
		label: {
			control: 'text',
		},
		menuTrigger: {
			control: 'radio',
			options: ['input', 'focus', 'manual'],
		},
		name: {
			control: 'text',
		},
		placeholder: {
			control: 'text',
		},
	},
	component: ComboBox,
	parameters: {
		controls: {
			include: [
				'allowsCustomValue',
				'description',
				'descriptionArea',
				'isDisabled',
				'isInvalid',
				'isRequired',
				'label',
				'menuTrigger',
				'name',
				'onChange',
				'onInputChange',
				'onSelectionChange',
				'placeholder',
			],
		},
	},
	tags: ['autodocs'],
	title: 'Components/ComboBox',
};

type Story = StoryObj<typeof ComboBox>;

export const Default: Story = {
	render(props) {
		return (
			<ComboBox {...props}>
				{languages.map((language) => (
					<ComboBoxItem id={language.id} key={language.id}>
						{language.name}
					</ComboBoxItem>
				))}
			</ComboBox>
		);
	},
};

export const DynamicItems: Story = {
	render: (props) => <DynamicItemsExample {...props} />,
};

export const Sections: Story = {
	render(props) {
		return (
			<ComboBox {...props}>
				<ComboBoxSection id="installed" title="Installed">
					<ComboBoxItem id="en_US">English (United States)</ComboBoxItem>
					<ComboBoxItem id="id_ID">Indonesian</ComboBoxItem>
				</ComboBoxSection>
				<ComboBoxSection id="available" title="Available">
					<ComboBoxItem id="af">Afrikaans</ComboBoxItem>
					<ComboBoxItem id="de_DE">German</ComboBoxItem>
					<ComboBoxItem id="fr_FR">French</ComboBoxItem>
					<ComboBoxItem id="ja">Japanese</ComboBoxItem>
				</ComboBoxSection>
			</ComboBox>
		);
	},
};

export const DynamicSections: Story = {
	render: (props) => <DynamicSectionsExample {...props} />,
};

export const ItemDescription: Story = {
	render: (props) => <ItemDescriptionExample {...props} />,
};

export const DisabledItems: Story = {
	args: {
		disabledKeys: ['ar', 'ja', 'zh_CN'],
	},
	render: DynamicItems.render,
};

export const Selected: Story = {
	args: {
		defaultSelectedKey: 'en_US',
	},
	render: DynamicItems.render,
};

export const Controlled: Story = {
	render: (props) => <ControlledExample {...props} />,
};

export const CustomValue: Story = {
	args: {
		allowsCustomValue: true,
		description: 'Pick a language or type your own.',
	},
	render: DynamicItems.render,
};

export const OpenOnFocus: Story = {
	args: {
		menuTrigger: 'focus',
	},
	render: DynamicItems.render,
};

export const EmptyState: Story = {
	args: {
		allowsEmptyCollection: true,
		renderEmptyState: () => 'No languages found.',
	},
	render: DynamicItems.render,
};

export const AsyncLoading: Story = {
	render: (props) => <AsyncLoadingExample {...props} />,
};

export const Disabled: Story = {
	args: {
		isDisabled: true,
	},
	render: Default.render,
};

export const Required: Story = {
	args: {
		isRequired: true,
	},
	render: Default.render,
};

export const WithDescription: Story = {
	args: {
		description: 'Select the language for the site.',
	},
	render: Default.render,
};

export const Invalid: Story = {
	args: {
		isInvalid: true,
	},
	name: 'Invalid (controlled)',
	render: Default.render,
};

export const WithErrorMessage: Story = {
	args: {
		errorMessage: 'An unexpected error occurred.',
	},
	name: 'With Error Message (controlled)',
	render: Default.render,
};

export default meta;
