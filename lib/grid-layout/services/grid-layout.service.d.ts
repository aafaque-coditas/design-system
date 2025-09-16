import { Observable } from 'rxjs';
import { GridsterItem } from 'angular-gridster2';
import { GridLayoutState, GridItemData, GridLayoutConfig, GridEvent } from '../interfaces/grid.interface';
import * as i0 from "@angular/core";
export declare class GridLayoutService {
    private stateSubject;
    private eventsSubject;
    state$: Observable<GridLayoutState>;
    events$: Observable<GridEvent | null>;
    constructor();
    getState(): GridLayoutState;
    updateConfig(config: Partial<GridLayoutConfig>): void;
    setItems(items: GridItemData[]): void;
    addItem(item: GridItemData): void;
    updateItem(itemId: string, updates: Partial<GridItemData>): void;
    removeItem(itemId: string): void;
    setActiveTab(itemId: string, tabId: string): void;
    onItemChange(item: GridsterItem, itemComponent: any): void;
    onItemResize(item: GridsterItem, itemComponent: any): void;
    private emitEvent;
    exportLayout(): string;
    importLayout(layoutJson: string): void;
    resetLayout(): void;
    calculateHeight(item: GridItemData, contentHeight?: number): number;
    static ɵfac: i0.ɵɵFactoryDeclaration<GridLayoutService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<GridLayoutService>;
}
