import { GridsterConfig, GridsterItem } from 'angular-gridster2';
export type HeightUnit = 'px' | '%' | 'rem' | 'max-content';
export interface GridItemTab {
    id: string;
    label: string;
    content?: any;
    disabled?: boolean;
}
export interface GridItemData extends GridsterItem {
    id: string;
    tabs?: GridItemTab[];
    activeTabId?: string;
    data?: any;
    heightUnit?: HeightUnit;
    originalHeight?: number | string;
}
export interface GridLayoutConfig extends Partial<GridsterConfig> {
    heightUnit?: HeightUnit;
    autoHeight?: boolean;
}
export interface GridLayoutState {
    items: GridItemData[];
    config: GridLayoutConfig;
    isDragging: boolean;
    isResizing: boolean;
    draggedItem?: string;
    resizedItem?: string;
}
export interface CollisionInfo {
    collides: boolean;
    collidingItems: string[];
}
export interface GridEvent {
    type: 'drag' | 'resize' | 'drop' | 'resizeStop' | 'tabChange';
    itemId: string;
    data?: any;
}
