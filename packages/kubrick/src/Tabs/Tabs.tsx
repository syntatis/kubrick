import { forwardRef, ReactElement } from 'react';
import {
	Tab as AriaTab,
	Tabs as AriaTabs,
	TabsProps as AriaTabsProps,
	TabList,
	TabPanel,
	TabPanels,
} from 'react-aria-components';
import { GlobalProps } from '../types';
import { useProps } from '../useProps';
import { TabProps } from './Tab';
import styles from './Tabs.module.scss';
import { useTabsProvider } from './TabsProvider';

interface TabsProps
	extends
		GlobalProps,
		Omit<AriaTabsProps, 'children' | 'className' | 'id' | 'style'> {
	children: Array<ReactElement<TabProps>> | ReactElement<TabProps>;
}

/**
 * ```jsx
 * import { Tabs } from '@syntatis/kubrick';
 * ```
 *
 * A `Tabs` component is used to organize content. It consists a series of tabs,
 * each representing a section of content. When a tab is clicked or selected,
 * the corresponding content associated with the tab is displayed while
 * hiding the content of the other section. This is useful when
 * you have a long list of content to display in a limited
 * space.
 */
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
	(props: TabsProps, forwardedRef) => {
		const { clsx, componentProps, rootProps } = useProps('Tabs', props);
		const {
			children,
			disabledKeys,
			keyboardActivation,
			orientation: propOrientation,
			...tabsProps
		} = componentProps;
		const { context, navigate, url } = useTabsProvider();
		const orientation = context === 'settings' ? 'horizontal' : propOrientation;
		const tabs = Array.isArray(children) ? children : [children];
		const rootAttrs = rootProps({
			classNames: styles.root,
		});
		const tabListClassName = clsx({
			classNames: styles.tabItems,
			prefixedNames: 'items',
		});
		const tabItemClassName = clsx({
			classNames: styles.tabItem,
			prefixedNames: 'item',
		});
		const panelClassName = clsx({
			classNames: styles.tabPanel,
			prefixedNames: 'panel',
		});
		const getTabKey = (tab: ReactElement<TabProps>, index: number) => {
			return String(tab.key ?? tab.props.id ?? index);
		};

		if (navigate && url && !context) {
			const disabledKeySet = new Set(
				Array.from(disabledKeys ?? [], (key) => String(key))
			);
			const firstTab = tabs.at(0);
			const selectedKey =
				tabsProps.selectedKey != null ? String(tabsProps.selectedKey)
				: tabsProps.defaultSelectedKey != null ?
					String(tabsProps.defaultSelectedKey)
				: firstTab ? getTabKey(firstTab, 0)
				: undefined;
			const selectedTab = tabs.find((tab, index) => {
				return getTabKey(tab, index) === selectedKey;
			});

			return (
				<div
					{...rootAttrs}
					data-context={context}
					data-orientation={orientation}
				>
					<div
						aria-orientation={orientation}
						className={tabListClassName}
						ref={forwardedRef}
						role="tablist"
					>
						{tabs.map((tab, index) => {
							const key = getTabKey(tab, index);
							const isDisabled =
								Boolean(tabsProps.isDisabled) || disabledKeySet.has(key);
							const uri = new URL(url);

							uri.searchParams.set(navigate, key);

							return (
								<a
									className={tabItemClassName}
									data-disabled={isDisabled || undefined}
									data-selected={key === selectedKey || undefined}
									href={isDisabled ? undefined : uri.toString()}
									key={key}
								>
									{tab.props.title}
								</a>
							);
						})}
					</div>
					{selectedTab && (
						<div className={panelClassName} role="tabpanel">
							{selectedTab.props.children}
						</div>
					)}
				</div>
			);
		}

		return (
			<AriaTabs
				{...tabsProps}
				className={rootAttrs.className}
				data-context={context}
				data-testid={rootAttrs['data-testid']}
				disabledKeys={disabledKeys}
				id={rootAttrs.id}
				keyboardActivation={
					navigate ? 'manual' : (keyboardActivation ?? 'automatic')
				}
				orientation={orientation}
				style={rootAttrs.style}
			>
				<TabList className={tabListClassName} ref={forwardedRef}>
					{tabs.map((tab, index) => {
						const key = getTabKey(tab, index);

						return (
							<AriaTab className={tabItemClassName} id={key} key={key}>
								{tab.props.title}
							</AriaTab>
						);
					})}
				</TabList>
				<TabPanels>
					{tabs.map((tab, index) => {
						const key = getTabKey(tab, index);

						return (
							<TabPanel className={panelClassName} id={key} key={key}>
								{tab.props.children}
							</TabPanel>
						);
					})}
				</TabPanels>
			</AriaTabs>
		);
	}
);

Tabs.displayName = 'Tabs';
