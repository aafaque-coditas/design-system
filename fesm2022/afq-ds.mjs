import * as i0 from '@angular/core';
import { Input, Component, forwardRef, Injectable, EventEmitter, ViewChild, Output, ChangeDetectionStrategy, ViewChildren, NgModule } from '@angular/core';
import * as i2 from '@angular/common';
import { CommonModule } from '@angular/common';
import * as i2$1 from '@angular/material/button';
import { MatButtonModule } from '@angular/material/button';
import * as i1 from '@angular/material/input';
import { MatInputModule } from '@angular/material/input';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Subject, debounceTime, takeUntil, BehaviorSubject } from 'rxjs';
import { takeUntil as takeUntil$1 } from 'rxjs/operators';
import * as i3 from 'angular-gridster2';
import { GridsterModule } from 'angular-gridster2';

class ButtonComponent {
    variant = 'primary';
    disabled = false;
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: ButtonComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "19.2.14", type: ButtonComponent, isStandalone: true, selector: "ds-button", inputs: { variant: "variant", disabled: "disabled" }, ngImport: i0, template: "<img src=\"assets/icons/success_modal.svg\" alt=\"success-modal\" />\r\n\r\n<button mat-raised-button [ngClass]=\"variant\" [disabled]=\"disabled\">\r\n  <ng-content></ng-content>\r\n</button>", styles: ["button.primary{background-color:#1976d2;color:#fff}button.secondary{background-color:#9c27b0;color:#fff}button.tertiary{background-color:transparent;border:1px solid #1976d2;color:#1976d2}button:disabled{opacity:.6}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "directive", type: i2.NgClass, selector: "[ngClass]", inputs: ["class", "ngClass"] }, { kind: "ngmodule", type: MatButtonModule }, { kind: "component", type: i2$1.MatButton, selector: "    button[mat-button], button[mat-raised-button], button[mat-flat-button],    button[mat-stroked-button]  ", exportAs: ["matButton"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: ButtonComponent, decorators: [{
            type: Component,
            args: [{ selector: 'ds-button', imports: [CommonModule, MatButtonModule], template: "<img src=\"assets/icons/success_modal.svg\" alt=\"success-modal\" />\r\n\r\n<button mat-raised-button [ngClass]=\"variant\" [disabled]=\"disabled\">\r\n  <ng-content></ng-content>\r\n</button>", styles: ["button.primary{background-color:#1976d2;color:#fff}button.secondary{background-color:#9c27b0;color:#fff}button.tertiary{background-color:transparent;border:1px solid #1976d2;color:#1976d2}button:disabled{opacity:.6}\n"] }]
        }], propDecorators: { variant: [{
                type: Input
            }], disabled: [{
                type: Input
            }] } });

class InputComponent {
    label = '';
    placeholder = '';
    type = 'text';
    debounceTime = 0; // Add configurable debounce time
    value = null;
    disabled = false;
    propagateChange = () => { };
    propagateTouch = () => { };
    valueSubject = new Subject();
    destroy$ = new Subject();
    ngOnInit() {
        this.valueSubject.pipe(debounceTime(this.debounceTime), takeUntil(this.destroy$)).subscribe(value => {
            this.propagateChange(value);
        });
    }
    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
    }
    writeValue(value) {
        this.value = value || '';
    }
    registerOnChange(fn) {
        this.propagateChange = fn;
    }
    registerOnTouched(fn) {
        this.propagateTouch = fn;
    }
    setDisabledState(isDisabled) {
        this.disabled = isDisabled;
    }
    onInputChange(event) {
        const value = event.target.value;
        this.value = value;
        this.valueSubject.next(value);
    }
    onTouched() {
        this.propagateTouch();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: InputComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "19.2.14", type: InputComponent, isStandalone: true, selector: "ds-input", inputs: { label: "label", placeholder: "placeholder", type: "type", debounceTime: "debounceTime" }, providers: [{
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => InputComponent),
                multi: true
            }], ngImport: i0, template: "<mat-form-field class=\"example-full-width\">\r\n  <mat-label>{{label}}</mat-label>\r\n  <input matInput [type]=\"type\" [value]=\"value\" (input)=\"onInputChange($event)\" (blur)=\"onTouched()\" autocomplete=\"off\"\r\n    [placeholder]=\"placeholder\" [disabled]=\"disabled\">\r\n</mat-form-field>", styles: [":host{display:block;margin-bottom:1rem}.example-full-width{width:100%}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "ngmodule", type: MatInputModule }, { kind: "directive", type: i1.MatInput, selector: "input[matInput], textarea[matInput], select[matNativeControl],      input[matNativeControl], textarea[matNativeControl]", inputs: ["disabled", "id", "placeholder", "name", "required", "type", "errorStateMatcher", "aria-describedby", "value", "readonly", "disabledInteractive"], exportAs: ["matInput"] }, { kind: "component", type: i1.MatFormField, selector: "mat-form-field", inputs: ["hideRequiredMarker", "color", "floatLabel", "appearance", "subscriptSizing", "hintLabel"], exportAs: ["matFormField"] }, { kind: "directive", type: i1.MatLabel, selector: "mat-label" }, { kind: "ngmodule", type: MatFormFieldModule }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: InputComponent, decorators: [{
            type: Component,
            args: [{ selector: 'ds-input', standalone: true, imports: [CommonModule, MatInputModule, MatFormFieldModule], providers: [{
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => InputComponent),
                            multi: true
                        }], template: "<mat-form-field class=\"example-full-width\">\r\n  <mat-label>{{label}}</mat-label>\r\n  <input matInput [type]=\"type\" [value]=\"value\" (input)=\"onInputChange($event)\" (blur)=\"onTouched()\" autocomplete=\"off\"\r\n    [placeholder]=\"placeholder\" [disabled]=\"disabled\">\r\n</mat-form-field>", styles: [":host{display:block;margin-bottom:1rem}.example-full-width{width:100%}\n"] }]
        }], propDecorators: { label: [{
                type: Input
            }], placeholder: [{
                type: Input
            }], type: [{
                type: Input
            }], debounceTime: [{
                type: Input
            }] } });

class GridLayoutService {
    stateSubject = new BehaviorSubject({
        items: [],
        config: {
            gridType: 'fit',
            compactType: 'none',
            margin: 10,
            outerMargin: true,
            outerMarginTop: null,
            outerMarginRight: null,
            outerMarginBottom: null,
            outerMarginLeft: null,
            useTransformPositioning: true,
            mobileBreakpoint: 640,
            minCols: 1,
            maxCols: 100,
            minRows: 1,
            maxRows: 100,
            maxItemCols: 100,
            minItemCols: 1,
            maxItemRows: 100,
            minItemRows: 1,
            maxItemArea: 2500,
            minItemArea: 1,
            defaultItemCols: 1,
            defaultItemRows: 1,
            fixedColWidth: 105,
            fixedRowHeight: 105,
            keepFixedHeightInMobile: false,
            keepFixedWidthInMobile: false,
            scrollSensitivity: 10,
            scrollSpeed: 20,
            enableEmptyCellClick: false,
            enableEmptyCellContextMenu: false,
            enableEmptyCellDrop: false,
            enableEmptyCellDrag: false,
            enableOccupiedCellDrop: false,
            emptyCellDragMaxCols: 50,
            emptyCellDragMaxRows: 50,
            ignoreMarginInRow: false,
            draggable: {
                enabled: true,
            },
            resizable: {
                enabled: true,
            },
            swap: false,
            pushItems: true,
            disablePushOnDrag: false,
            disablePushOnResize: false,
            pushDirections: { north: true, east: true, south: true, west: true },
            pushResizeItems: false,
            displayGrid: 'onDrag&Resize',
            disableWindowResize: false,
            disableWarnings: false,
            scrollToNewItems: false
        },
        isDragging: false,
        isResizing: false
    });
    eventsSubject = new BehaviorSubject(null);
    state$ = this.stateSubject.asObservable();
    events$ = this.eventsSubject.asObservable();
    constructor() { }
    getState() {
        return this.stateSubject.value;
    }
    updateConfig(config) {
        const currentState = this.getState();
        this.stateSubject.next({
            ...currentState,
            config: { ...currentState.config, ...config }
        });
    }
    setItems(items) {
        const currentState = this.getState();
        this.stateSubject.next({
            ...currentState,
            items: [...items]
        });
    }
    addItem(item) {
        const currentState = this.getState();
        this.stateSubject.next({
            ...currentState,
            items: [...currentState.items, item]
        });
    }
    updateItem(itemId, updates) {
        const currentState = this.getState();
        const items = currentState.items.map(item => item.id === itemId ? { ...item, ...updates } : item);
        this.stateSubject.next({
            ...currentState,
            items
        });
    }
    removeItem(itemId) {
        const currentState = this.getState();
        const items = currentState.items.filter(item => item.id !== itemId);
        this.stateSubject.next({
            ...currentState,
            items
        });
    }
    setActiveTab(itemId, tabId) {
        this.updateItem(itemId, { activeTabId: tabId });
        this.emitEvent({ type: 'tabChange', itemId, data: { tabId } });
    }
    onItemChange(item, itemComponent) {
        const itemData = this.getState().items.find(i => i.id === item.id);
        if (itemData) {
            this.updateItem(item.id, item);
            this.emitEvent({
                type: 'resize',
                itemId: item.id,
                data: { cols: item.cols, rows: item.rows, x: item.x, y: item.y }
            });
        }
    }
    onItemResize(item, itemComponent) {
        const itemData = this.getState().items.find(i => i.id === item.id);
        if (itemData) {
            this.emitEvent({
                type: 'resizeStop',
                itemId: item.id,
                data: { cols: item.cols, rows: item.rows, x: item.x, y: item.y }
            });
        }
    }
    emitEvent(event) {
        this.eventsSubject.next(event);
    }
    // Utility methods
    exportLayout() {
        return JSON.stringify(this.getState().items, null, 2);
    }
    importLayout(layoutJson) {
        try {
            const items = JSON.parse(layoutJson);
            this.setItems(items);
        }
        catch (error) {
            console.error('Failed to import layout:', error);
        }
    }
    resetLayout() {
        this.setItems([]);
    }
    // Helper methods for height calculations
    calculateHeight(item, contentHeight) {
        if (!item.heightUnit || item.heightUnit === 'px') {
            return typeof item.originalHeight === 'number' ? item.originalHeight : item.rows || 1;
        }
        switch (item.heightUnit) {
            case 'max-content':
                return contentHeight ? Math.ceil(contentHeight / (this.getState().config.fixedRowHeight || 105)) : item.rows || 1;
            case '%':
                // Calculate based on container height
                return item.rows || 1;
            case 'rem':
                // Convert rem to pixels (assuming 16px = 1rem)
                const remToPx = typeof item.originalHeight === 'number' ? item.originalHeight * 16 : 16;
                return Math.ceil(remToPx / (this.getState().config.fixedRowHeight || 105));
            default:
                return item.rows || 1;
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: GridLayoutService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: GridLayoutService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: GridLayoutService, decorators: [{
            type: Injectable,
            args: [{
                    providedIn: 'root'
                }]
        }], ctorParameters: () => [] });

class GridItemComponent {
    gridService;
    cdr;
    renderer;
    item;
    gridConfig = {};
    tabChange = new EventEmitter();
    itemElement;
    contentElement;
    destroy$ = new Subject();
    resizeObserver;
    activeTab = null;
    constructor(gridService, cdr, renderer) {
        this.gridService = gridService;
        this.cdr = cdr;
        this.renderer = renderer;
    }
    ngOnInit() {
        this.setActiveTab();
    }
    ngAfterViewInit() {
        this.setupResizeObserver();
        this.calculateHeight();
    }
    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
        }
    }
    get itemClass() {
        return {
            'grid-item': true,
            'static': this.item['static'],
            'with-tabs': this.item.tabs && this.item.tabs.length > 0
        };
    }
    setActiveTab() {
        if (this.item.tabs && this.item.tabs.length > 0) {
            const activeTabId = this.item.activeTabId || this.item.tabs[0].id;
            this.activeTab = this.item.tabs.find(tab => tab.id === activeTabId) || this.item.tabs[0];
        }
    }
    onTabClick(tab) {
        if (tab.disabled)
            return;
        this.activeTab = tab;
        this.gridService.setActiveTab(this.item.id, tab.id);
        this.tabChange.emit(tab.id);
        // Immediate recalculation for responsive tab switching
        setTimeout(() => this.calculateHeight(), 50);
        // Additional checks to ensure proper height calculation
        setTimeout(() => this.calculateHeight(), 200);
        setTimeout(() => this.calculateHeight(), 400);
    }
    getTabContentHtml() {
        if (!this.activeTab)
            return '';
        // If the activeTab has content, use it; otherwise use default content
        if (this.activeTab.content) {
            return this.activeTab.content;
        }
        // Try to get content from parent component (demo)
        const demoContent = this.getTabContentFromDemo();
        if (demoContent) {
            return demoContent;
        }
        return `<p>Content for ${this.activeTab.label}</p>`;
    }
    getTabContentFromDemo() {
        // Try to access the demo component's getTabContent method
        try {
            const demoComponent = window.demoComponent;
            if (demoComponent && demoComponent.getTabContent) {
                return demoComponent.getTabContent(this.item.id, this.activeTab.id);
            }
        }
        catch (error) {
            console.debug('Could not access demo content:', error);
        }
        // Fallback: generate content based on tab ID
        return this.generateFallbackContent();
    }
    generateFallbackContent() {
        const tabId = this.activeTab.id;
        const itemId = this.item.id;
        if (tabId.includes('dashboard') || tabId === 'tab1') {
            return `
        <h4>📊 Dashboard Overview</h4>
        <p>Welcome to your dashboard! Monitor your key performance indicators here.</p>
        <div class="metrics-grid">
          <div class="metric-card">
            <h5>💰 Revenue</h5>
            <p class="metric-value">$45,329</p>
          </div>
          <div class="metric-card">
            <h5>👥 Users</h5>
            <p class="metric-value">1,234</p>
          </div>
        </div>
      `;
        }
        else if (tabId.includes('analytics') || tabId === 'tab2') {
            return `
        <h4>📈 Analytics</h4>
        <p>Comprehensive analytics with detailed insights.</p>
        <div class="analytics-section">
          <p><strong>Page Views:</strong> 45,678 (↑ 15.2%)</p>
          <p><strong>Unique Visitors:</strong> 12,345 (↑ 8.7%)</p>
          <p><strong>Bounce Rate:</strong> 32.1% (↓ 2.3%)</p>
        </div>
      `;
        }
        else if (tabId.includes('info')) {
            return `
        <h4>📋 Information</h4>
        <p><strong>Dynamic height demo!</strong> This content adjusts the card height automatically.</p>
        <ul>
          <li>Automatic height calculation</li>
          <li>Smooth transitions</li>
          <li>Content-aware sizing</li>
          <li>Responsive design</li>
        </ul>
      `;
        }
        else if (tabId.includes('details')) {
            return `
        <h4>📊 Detailed Information</h4>
        <p>This tab has more content to show dynamic height adjustment.</p>
        <table class="spec-table">
          <tr><td>Framework:</td><td>Angular 19</td></tr>
          <tr><td>Grid Engine:</td><td>Gridster2</td></tr>
          <tr><td>Performance:</td><td>Optimized</td></tr>
        </table>
        <h5>Features</h5>
        <ul>
          <li>Responsive design</li>
          <li>Accessible components</li>
          <li>Smooth animations</li>
          <li>Touch support</li>
        </ul>
      `;
        }
        return `<p>Content for ${this.activeTab.label} tab in ${itemId}</p>`;
    }
    setupResizeObserver() {
        if (this.item.heightUnit === 'max-content' && this.contentElement) {
            this.resizeObserver = new ResizeObserver(() => {
                // Debounce for better performance but still responsive
                setTimeout(() => this.calculateHeight(), 50);
            });
            this.resizeObserver.observe(this.contentElement.nativeElement);
        }
    }
    calculateHeight() {
        if (this.item.heightUnit === 'max-content' && this.contentElement) {
            // Multiple attempts with different delays to ensure DOM is ready
            setTimeout(() => this.performHeightCalculation(), 100);
            setTimeout(() => this.performHeightCalculation(), 250);
            setTimeout(() => this.performHeightCalculation(), 500);
        }
    }
    performHeightCalculation() {
        if (!this.contentElement)
            return;
        const element = this.contentElement.nativeElement;
        const gridElement = element.closest('.grid-item');
        if (!gridElement)
            return;
        // Store original styles for restoration
        const originalGridHeight = gridElement.style.height;
        const originalGridMinHeight = gridElement.style.minHeight;
        const originalElementHeight = element.style.height;
        const originalElementMinHeight = element.style.minHeight;
        // Remove all height constraints for accurate measurement
        gridElement.style.height = 'auto';
        gridElement.style.minHeight = 'auto';
        element.style.height = 'auto';
        element.style.minHeight = 'auto';
        // Force multiple reflows to ensure accurate measurement
        gridElement.offsetHeight;
        element.offsetHeight;
        // Wait for any animations or transitions to complete
        setTimeout(() => {
            // Measure the entire grid item height (most accurate)
            const gridItemRect = gridElement.getBoundingClientRect();
            const totalGridItemHeight = Math.max(gridElement.scrollHeight, gridItemRect.height);
            // Also measure individual components for debugging
            const contentRect = element.getBoundingClientRect();
            const contentHeight = Math.max(element.scrollHeight, contentRect.height);
            const headerElement = gridElement.querySelector('.grid-item-header');
            const headerHeight = headerElement ? headerElement.getBoundingClientRect().height : 0;
            // Get computed styles to account for margins, padding, borders
            const gridItemStyles = window.getComputedStyle(gridElement);
            const gridItemBorderTop = parseFloat(gridItemStyles.borderTopWidth) || 0;
            const gridItemBorderBottom = parseFloat(gridItemStyles.borderBottomWidth) || 0;
            const gridItemPaddingTop = parseFloat(gridItemStyles.paddingTop) || 0;
            const gridItemPaddingBottom = parseFloat(gridItemStyles.paddingBottom) || 0;
            const elementStyles = window.getComputedStyle(element);
            const elementPaddingTop = parseFloat(elementStyles.paddingTop) || 0;
            const elementPaddingBottom = parseFloat(elementStyles.paddingBottom) || 0;
            const elementMarginTop = parseFloat(elementStyles.marginTop) || 0;
            const elementMarginBottom = parseFloat(elementStyles.marginBottom) || 0;
            // Calculate total actual height needed with very minimal buffer
            const totalBordersAndPadding = gridItemBorderTop + gridItemBorderBottom +
                gridItemPaddingTop + gridItemPaddingBottom +
                elementPaddingTop + elementPaddingBottom +
                elementMarginTop + elementMarginBottom;
            // Use the most accurate measurement: the actual grid item height
            const buffer = 2; // Ultra-minimal 2px buffer for precision
            const totalRequiredHeight = totalGridItemHeight + buffer;
            // Restore original styles
            gridElement.style.height = originalGridHeight;
            gridElement.style.minHeight = originalGridMinHeight;
            element.style.height = originalElementHeight;
            element.style.minHeight = originalElementMinHeight;
            // Calculate rows with more precision
            const rowHeight = this.gridService.getState().config.fixedRowHeight || 50;
            const exactRows = totalRequiredHeight / rowHeight;
            // Use more aggressive rounding for tighter fit
            // If we're very close to a whole number, try the lower value
            const fractionalPart = exactRows - Math.floor(exactRows);
            let calculatedRows;
            if (fractionalPart < 0.1) {
                // Very close to lower boundary, use floor
                calculatedRows = Math.floor(exactRows);
            }
            else if (fractionalPart > 0.9) {
                // Very close to upper boundary, use ceiling
                calculatedRows = Math.ceil(exactRows);
            }
            else {
                // In between, use ceiling but try to minimize wasted space
                calculatedRows = Math.ceil(exactRows);
            }
            const newRows = Math.max(1, calculatedRows);
            const currentRows = this.item.rows || 1;
            // Update for any change to ensure precision
            if (newRows !== currentRows) {
                console.log(`🎯 Ultra-precise height calculation for ${this.item.id}:`, {
                    totalGridItemHeight: Math.round(totalGridItemHeight),
                    contentHeight: Math.round(contentHeight),
                    headerHeight: Math.round(headerHeight),
                    bordersAndPadding: Math.round(totalBordersAndPadding),
                    buffer: buffer,
                    totalRequired: Math.round(totalRequiredHeight),
                    exactRows: exactRows.toFixed(3),
                    fractionalPart: fractionalPart.toFixed(3),
                    roundingStrategy: fractionalPart < 0.1 ? 'floor' : fractionalPart > 0.9 ? 'ceil' : 'ceil',
                    calculatedRows,
                    currentRows,
                    newRows,
                    rowHeight,
                    activeTab: this.activeTab?.id,
                    heightUnit: this.item.heightUnit,
                    gridsterAllocated: newRows * rowHeight + 'px',
                    wastedSpace: Math.round((newRows * rowHeight) - totalRequiredHeight) + 'px',
                    efficiency: ((totalRequiredHeight / (newRows * rowHeight)) * 100).toFixed(1) + '%'
                });
                // Update the item and gridster
                this.item.rows = newRows;
                this.gridService.updateItem(this.item.id, { rows: newRows });
                // Force gridster layout update
                this.triggerGridsterLayoutUpdate();
                this.cdr.detectChanges();
            }
        }, 10); // Small delay for accurate measurement
    }
    triggerGridsterLayoutUpdate() {
        // Trigger a layout recalculation to ensure gridster recognizes height changes
        setTimeout(() => {
            const gridState = this.gridService.getState();
            if (gridState && gridState.items) {
                // Emit a change event to force gridster to recalculate
                this.gridService.updateConfig({
                    ...gridState.config,
                    // Force layout recalculation
                    api: {
                        ...gridState.config.api,
                        resize: () => {
                            console.log('🔄 Gridster layout recalculated for height change');
                        }
                    }
                });
            }
        }, 50);
    }
    // Public method for external triggering of height recalculation
    recalculateHeight() {
        this.calculateHeight();
    }
    // Template helper methods
    trackByTabId(index, tab) {
        return tab.id;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: GridItemComponent, deps: [{ token: GridLayoutService }, { token: i0.ChangeDetectorRef }, { token: i0.Renderer2 }], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "19.2.14", type: GridItemComponent, isStandalone: true, selector: "ds-grid-item", inputs: { item: "item", gridConfig: "gridConfig" }, outputs: { tabChange: "tabChange" }, viewQueries: [{ propertyName: "itemElement", first: true, predicate: ["itemElement"], descendants: true, static: true }, { propertyName: "contentElement", first: true, predicate: ["contentElement"], descendants: true }], ngImport: i0, template: "<div #itemElement [ngClass]=\"itemClass\" [attr.data-height-unit]=\"item.heightUnit\">\n\n    <!-- Header with tabs -->\n    <div class=\"grid-item-header\" *ngIf=\"item.tabs && item.tabs.length > 0\">\n        <div class=\"tabs\">\n            <button *ngFor=\"let tab of item.tabs; trackBy: trackByTabId\" class=\"tab\"\n                [class.active]=\"activeTab?.id === tab.id\" [class.disabled]=\"tab.disabled\" [disabled]=\"tab.disabled\"\n                (click)=\"onTabClick(tab)\">\n                {{ tab.label }}\n            </button>\n        </div>\n    </div>\n\n    <!-- Content area -->\n    <div #contentElement class=\"grid-item-content\" [class.with-tabs]=\"item.tabs && item.tabs.length > 0\">\n        <ng-content></ng-content>\n\n        <!-- Tab content -->\n        <div class=\"tab-content\" *ngIf=\"activeTab\" [innerHTML]=\"getTabContentHtml()\">\n        </div>\n    </div>\n</div>\n", styles: [".grid-item{background:#fff;border:1px solid #e0e0e0;border-radius:8px;box-shadow:0 2px 4px #0000001a;display:flex;flex-direction:column;width:100%;box-sizing:border-box;-webkit-user-select:none;user-select:none;transition:box-shadow .2s ease,transform .2s ease,height .3s ease;overflow:visible;position:relative}.grid-item[data-height-unit=max-content]{height:auto!important;min-height:fit-content}.grid-item:not([data-height-unit=max-content]){height:100%;overflow:hidden}.grid-item:hover{box-shadow:0 4px 8px #00000026}.grid-item.static{opacity:.8}.grid-item.with-tabs .grid-item-content{flex:1;min-height:0}:host{display:block;height:100%;width:100%}.gridster-item-wrapper{height:100%;width:100%}.grid-item-header{flex-shrink:0;background:#f8f9fa;border-bottom:1px solid #e0e0e0;padding:0;border-radius:8px 8px 0 0}.tabs{display:flex;overflow-x:auto}.tabs::-webkit-scrollbar{height:2px}.tabs::-webkit-scrollbar-track{background:transparent}.tabs::-webkit-scrollbar-thumb{background:#ccc;border-radius:1px}.tab{background:transparent;border:none;padding:12px 16px;cursor:pointer;font-size:14px;font-weight:500;color:#666;border-bottom:2px solid transparent;white-space:nowrap;flex-shrink:0;transition:all .2s ease}.tab:hover:not(.disabled){background:#007bff1a;color:#007bff}.tab.active{color:#007bff;border-bottom-color:#007bff;background:#007bff0d}.tab.disabled{color:#ccc;cursor:not-allowed;background:#0000000d}.grid-item-content{display:flex;flex-direction:column}.grid-item[data-height-unit=max-content] .grid-item-content{padding:12px;flex:none;min-height:auto;overflow:visible}.grid-item:not([data-height-unit=max-content]) .grid-item-content{padding:16px;flex:1;min-height:0;overflow:auto}.grid-item-content.with-tabs{border-radius:0 0 8px 8px}.grid-item[data-height-unit=max-content] .grid-item-content.with-tabs{padding-top:8px}.grid-item:not([data-height-unit=max-content]) .grid-item-content.with-tabs{padding-top:12px}.tab-content{display:flex;flex-direction:column}.grid-item[data-height-unit=max-content] .tab-content{flex:none;min-height:auto}.grid-item[data-height-unit=max-content] .tab-content h4,.grid-item[data-height-unit=max-content] .tab-content h5,.grid-item[data-height-unit=max-content] .tab-content h6{margin:0 0 8px;color:#333;font-weight:600}.grid-item[data-height-unit=max-content] .tab-content p{margin:0 0 8px;line-height:1.5;color:#666}.grid-item:not([data-height-unit=max-content]) .tab-content{flex:1;min-height:0}.grid-item:not([data-height-unit=max-content]) .tab-content h4,.grid-item:not([data-height-unit=max-content]) .tab-content h5,.grid-item:not([data-height-unit=max-content]) .tab-content h6{margin:0 0 12px;color:#333;font-weight:600}.grid-item:not([data-height-unit=max-content]) .tab-content p{margin:0 0 12px;line-height:1.6;color:#666}.tab-content h4{font-size:1.1rem;border-bottom:2px solid #e0e0e0;padding-bottom:8px}.tab-content h5{font-size:1rem}.grid-item[data-height-unit=max-content] .tab-content h5{margin-top:12px}.grid-item:not([data-height-unit=max-content]) .tab-content h5{margin-top:16px}.tab-content h6{font-size:.9rem;color:#666}.tab-content ul,.tab-content ol{margin:0 0 16px;padding-left:20px}.tab-content ul li,.tab-content ol li{margin-bottom:4px;line-height:1.5}.tab-content .metrics-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px;margin:16px 0}.tab-content .metric-card{background:#f8f9fa;padding:12px;border-radius:6px;text-align:center;border:1px solid #e9ecef}.tab-content .metric-card h5{margin:0 0 8px;font-size:.85rem;color:#666}.tab-content .metric-card .metric-value{font-size:1.4rem;font-weight:700;color:#007bff;margin:0}.tab-content .metric-card .metric-change{font-size:.8rem;margin:4px 0 0}.tab-content .metric-card .metric-change.positive{color:#28a745}.tab-content .metric-card .metric-change.negative{color:#dc3545}.tab-content .activity-list{list-style:none;padding:0}.tab-content .activity-list li{padding:8px 12px;background:#f8f9fa;margin-bottom:4px;border-radius:4px;border-left:3px solid #007bff;font-size:.9rem}.tab-content .analytics-section,.tab-content .geo-stats,.tab-content .device-stats{background:#f8f9fa;padding:12px;border-radius:6px;margin:12px 0}.tab-content .analytics-section p,.tab-content .geo-stats p,.tab-content .device-stats p{margin:4px 0;display:flex;justify-content:space-between;font-size:.9rem}.tab-content .analytics-section p strong,.tab-content .geo-stats p strong,.tab-content .device-stats p strong{color:#333}.tab-content .settings-group{margin:16px 0;padding:12px;background:#f8f9fa;border-radius:6px}.tab-content .settings-group h5{margin:0 0 12px}.tab-content .settings-group label{display:block;margin:8px 0;font-size:.9rem;cursor:pointer}.tab-content .settings-group label input[type=checkbox]{margin-right:8px}.tab-content .settings-group .btn-primary{background:#007bff;color:#fff;border:none;padding:6px 12px;border-radius:4px;font-size:.9rem;cursor:pointer;margin-top:8px}.tab-content .settings-group .btn-primary:hover{background:#0056b3}.tab-content .spec-table,.tab-content .data-table{width:100%;border-collapse:collapse;margin:12px 0;font-size:.9rem}.tab-content .spec-table th,.tab-content .spec-table td,.tab-content .data-table th,.tab-content .data-table td{padding:8px 12px;text-align:left;border-bottom:1px solid #e0e0e0}.tab-content .spec-table th,.tab-content .data-table th{background:#f8f9fa;font-weight:600;color:#333}.tab-content .spec-table .positive,.tab-content .data-table .positive{color:#28a745;font-weight:600}.tab-content .spec-table .negative,.tab-content .data-table .negative{color:#dc3545;font-weight:600}.tab-content .chart-container{margin:16px 0}.tab-content .chart-placeholder{display:flex;align-items:flex-end;gap:8px;height:120px;padding:12px;background:#f8f9fa;border-radius:6px;margin:12px 0}.tab-content .chart-placeholder .chart-bar{flex:1;background:linear-gradient(to top,#007bff,#63b3ed);border-radius:2px 2px 0 0;min-height:20px;transition:all .3s ease}.tab-content .chart-placeholder .chart-bar:hover{background:linear-gradient(to top,#0056b3,#4a9eed)}.tab-content .chart-caption{font-size:.85rem;color:#666;text-align:center;margin:8px 0 0}.tab-content .chart-stats{background:#f8f9fa;padding:12px;border-radius:6px;margin:12px 0}.tab-content .chart-stats p{margin:4px 0;font-size:.9rem}.tab-content .export-options{margin:16px 0}.tab-content .export-buttons{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin:12px 0}.tab-content .export-btn{background:#6c757d;color:#fff;border:none;padding:8px 12px;border-radius:4px;font-size:.85rem;cursor:pointer;transition:background .2s ease}.tab-content .export-btn:hover{background:#545b62}.tab-content .export-settings{background:#f8f9fa;padding:12px;border-radius:6px;margin:12px 0}.tab-content .export-settings label{display:block;margin:6px 0;font-size:.9rem}.tab-content .export-settings label input{margin-right:8px}.tab-content .export-settings input[type=date]{padding:4px 8px;border:1px solid #ccc;border-radius:4px;font-size:.85rem}.tab-content .export-preview{background:#e7f3ff;padding:12px;border-radius:6px;border-left:4px solid #007bff;margin:12px 0}.tab-content .export-preview ul{margin:8px 0}.tab-content .code-example{background:#1e1e1e;color:#f8f8f2;padding:12px;border-radius:6px;margin:12px 0;font-family:Courier New,monospace}.tab-content .code-example code{background:none;color:#f8f8f2;font-size:.9rem}.tab-content .info-section .metric-list,.tab-content .details-content .metric-list{background:#f8f9fa;padding:12px;border-radius:6px;margin:12px 0}.tab-content .info-section .metric-list .metric-item,.tab-content .details-content .metric-list .metric-item{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #e0e0e0}.tab-content .info-section .metric-list .metric-item:last-child,.tab-content .details-content .metric-list .metric-item:last-child{border-bottom:none}.tab-content .info-section .metric-list .metric-item .label,.tab-content .details-content .metric-list .metric-item .label{color:#666;font-size:.9rem}.tab-content .info-section .metric-list .metric-item .value,.tab-content .details-content .metric-list .metric-item .value{font-weight:600;color:#333;font-size:.9rem}.tab-content .table-summary{background:#e7f3ff;padding:12px;border-radius:6px;border-left:4px solid #007bff;margin:12px 0}.tab-content .table-summary p{margin:4px 0;font-size:.9rem}.tab-content .alert-section{background:#fff3cd;padding:12px;border:1px solid #ffeaa7;border-radius:6px;margin:16px 0;border-left:4px solid #f39c12}.tab-content .alert-section h6{margin:0 0 8px;color:#856404}.tab-content .alert-section p{margin:0;color:#856404;font-size:.9rem}.tab-content .analytics-insights{background:#f8f9fa;padding:12px;border-radius:6px;margin:16px 0}.tab-content .analytics-insights h6{margin:0 0 12px;color:#333}.tab-content .analytics-insights ul{margin:0;padding-left:20px}.tab-content .analytics-insights ul li{margin-bottom:6px;font-size:.9rem;line-height:1.4}.tab-content .performance-metrics{background:#e7f3ff;padding:10px;border-radius:4px;margin:12px 0;border-left:3px solid #007bff}.tab-content .performance-metrics h6{margin:0 0 6px;font-size:.85rem;color:#333}.tab-content .performance-metrics p{margin:0;font-size:.8rem;color:#666}.tab-content .integration-notes{background:#f8f9fa;padding:10px;border-radius:4px;margin:12px 0;border:1px solid #e0e0e0}.tab-content .integration-notes h6{margin:0 0 6px;font-size:.85rem;color:#333}.tab-content .integration-notes p{margin:0;font-size:.8rem;color:#666;line-height:1.3}.tab-content .performance-indicators{background:#e8f5e8;padding:12px;border-radius:6px;margin:16px 0;border-left:4px solid #28a745}.tab-content .performance-indicators h6{margin:0 0 8px;color:#155724}.tab-content .performance-indicators p{margin:4px 0;font-size:.85rem;color:#155724}.tab-content .funnel-stats{background:#f8f9fa;padding:12px;border-radius:6px;margin:12px 0}.tab-content .funnel-stats p{margin:4px 0;display:flex;justify-content:space-between;font-size:.9rem;padding:4px 0;border-bottom:1px solid #e0e0e0}.tab-content .funnel-stats p:last-child{border-bottom:none}.tab-content .funnel-stats p strong{color:#333}.tab-content .compliance-notice{background:#f8f9fa;padding:12px;border:1px solid #6c757d;border-radius:6px;margin:16px 0}.tab-content .compliance-notice h6{margin:0 0 8px;color:#495057}.tab-content .compliance-notice p{margin:2px 0;font-size:.8rem;color:#6c757d}.tab-content .table-container{overflow-x:auto;margin:12px 0}.tab-content small{font-size:.75rem;color:#666;display:block;margin-top:4px}@media (prefers-color-scheme: dark){.tab-content h4,.tab-content h5,.tab-content h6{color:#f0f0f0}.tab-content h4{border-bottom-color:#4a5568}.tab-content p{color:silver}.tab-content .metric-card,.tab-content .analytics-section,.tab-content .geo-stats,.tab-content .device-stats,.tab-content .settings-group,.tab-content .chart-stats,.tab-content .export-settings{background:#2d3748;border-color:#4a5568}.tab-content .activity-list li{background:#2d3748;border-left-color:#63b3ed}.tab-content .spec-table th,.tab-content .data-table th{background:#2d3748;color:#f0f0f0}.tab-content .spec-table td,.tab-content .data-table td{border-bottom-color:#4a5568}.tab-content .chart-placeholder{background:#2d3748}.tab-content .export-preview,.tab-content .table-summary{background:#2a4365;border-left-color:#63b3ed}.tab-content .export-btn{background:#4a5568}.tab-content .export-btn:hover{background:#2d3748}}@media (max-width: 768px){.grid-item{border-radius:6px}.tab{padding:10px 12px;font-size:13px}.grid-item-content{padding:12px}}@media (prefers-color-scheme: dark){.grid-item{background:#2d3748;border-color:#4a5568;color:#e2e8f0}.grid-item:hover{box-shadow:0 4px 8px #0000004d}.grid-item-header{background:#1a202c;border-bottom-color:#4a5568}.tab{color:#a0aec0}.tab:hover:not(.disabled){background:#007bff33;color:#63b3ed}.tab.active{color:#63b3ed;border-bottom-color:#63b3ed;background:#007bff1a}.tab.disabled{color:#4a5568;background:#ffffff0d}}@media (prefers-contrast: high){.grid-item{border-width:2px;border-color:#000}.tab{border-bottom-width:3px}.tab.active{border-bottom-color:#000}}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "directive", type: i2.NgClass, selector: "[ngClass]", inputs: ["class", "ngClass"] }, { kind: "directive", type: i2.NgForOf, selector: "[ngFor][ngForOf]", inputs: ["ngForOf", "ngForTrackBy", "ngForTemplate"] }, { kind: "directive", type: i2.NgIf, selector: "[ngIf]", inputs: ["ngIf", "ngIfThen", "ngIfElse"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: GridItemComponent, decorators: [{
            type: Component,
            args: [{ selector: 'ds-grid-item', standalone: true, imports: [CommonModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<div #itemElement [ngClass]=\"itemClass\" [attr.data-height-unit]=\"item.heightUnit\">\n\n    <!-- Header with tabs -->\n    <div class=\"grid-item-header\" *ngIf=\"item.tabs && item.tabs.length > 0\">\n        <div class=\"tabs\">\n            <button *ngFor=\"let tab of item.tabs; trackBy: trackByTabId\" class=\"tab\"\n                [class.active]=\"activeTab?.id === tab.id\" [class.disabled]=\"tab.disabled\" [disabled]=\"tab.disabled\"\n                (click)=\"onTabClick(tab)\">\n                {{ tab.label }}\n            </button>\n        </div>\n    </div>\n\n    <!-- Content area -->\n    <div #contentElement class=\"grid-item-content\" [class.with-tabs]=\"item.tabs && item.tabs.length > 0\">\n        <ng-content></ng-content>\n\n        <!-- Tab content -->\n        <div class=\"tab-content\" *ngIf=\"activeTab\" [innerHTML]=\"getTabContentHtml()\">\n        </div>\n    </div>\n</div>\n", styles: [".grid-item{background:#fff;border:1px solid #e0e0e0;border-radius:8px;box-shadow:0 2px 4px #0000001a;display:flex;flex-direction:column;width:100%;box-sizing:border-box;-webkit-user-select:none;user-select:none;transition:box-shadow .2s ease,transform .2s ease,height .3s ease;overflow:visible;position:relative}.grid-item[data-height-unit=max-content]{height:auto!important;min-height:fit-content}.grid-item:not([data-height-unit=max-content]){height:100%;overflow:hidden}.grid-item:hover{box-shadow:0 4px 8px #00000026}.grid-item.static{opacity:.8}.grid-item.with-tabs .grid-item-content{flex:1;min-height:0}:host{display:block;height:100%;width:100%}.gridster-item-wrapper{height:100%;width:100%}.grid-item-header{flex-shrink:0;background:#f8f9fa;border-bottom:1px solid #e0e0e0;padding:0;border-radius:8px 8px 0 0}.tabs{display:flex;overflow-x:auto}.tabs::-webkit-scrollbar{height:2px}.tabs::-webkit-scrollbar-track{background:transparent}.tabs::-webkit-scrollbar-thumb{background:#ccc;border-radius:1px}.tab{background:transparent;border:none;padding:12px 16px;cursor:pointer;font-size:14px;font-weight:500;color:#666;border-bottom:2px solid transparent;white-space:nowrap;flex-shrink:0;transition:all .2s ease}.tab:hover:not(.disabled){background:#007bff1a;color:#007bff}.tab.active{color:#007bff;border-bottom-color:#007bff;background:#007bff0d}.tab.disabled{color:#ccc;cursor:not-allowed;background:#0000000d}.grid-item-content{display:flex;flex-direction:column}.grid-item[data-height-unit=max-content] .grid-item-content{padding:12px;flex:none;min-height:auto;overflow:visible}.grid-item:not([data-height-unit=max-content]) .grid-item-content{padding:16px;flex:1;min-height:0;overflow:auto}.grid-item-content.with-tabs{border-radius:0 0 8px 8px}.grid-item[data-height-unit=max-content] .grid-item-content.with-tabs{padding-top:8px}.grid-item:not([data-height-unit=max-content]) .grid-item-content.with-tabs{padding-top:12px}.tab-content{display:flex;flex-direction:column}.grid-item[data-height-unit=max-content] .tab-content{flex:none;min-height:auto}.grid-item[data-height-unit=max-content] .tab-content h4,.grid-item[data-height-unit=max-content] .tab-content h5,.grid-item[data-height-unit=max-content] .tab-content h6{margin:0 0 8px;color:#333;font-weight:600}.grid-item[data-height-unit=max-content] .tab-content p{margin:0 0 8px;line-height:1.5;color:#666}.grid-item:not([data-height-unit=max-content]) .tab-content{flex:1;min-height:0}.grid-item:not([data-height-unit=max-content]) .tab-content h4,.grid-item:not([data-height-unit=max-content]) .tab-content h5,.grid-item:not([data-height-unit=max-content]) .tab-content h6{margin:0 0 12px;color:#333;font-weight:600}.grid-item:not([data-height-unit=max-content]) .tab-content p{margin:0 0 12px;line-height:1.6;color:#666}.tab-content h4{font-size:1.1rem;border-bottom:2px solid #e0e0e0;padding-bottom:8px}.tab-content h5{font-size:1rem}.grid-item[data-height-unit=max-content] .tab-content h5{margin-top:12px}.grid-item:not([data-height-unit=max-content]) .tab-content h5{margin-top:16px}.tab-content h6{font-size:.9rem;color:#666}.tab-content ul,.tab-content ol{margin:0 0 16px;padding-left:20px}.tab-content ul li,.tab-content ol li{margin-bottom:4px;line-height:1.5}.tab-content .metrics-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px;margin:16px 0}.tab-content .metric-card{background:#f8f9fa;padding:12px;border-radius:6px;text-align:center;border:1px solid #e9ecef}.tab-content .metric-card h5{margin:0 0 8px;font-size:.85rem;color:#666}.tab-content .metric-card .metric-value{font-size:1.4rem;font-weight:700;color:#007bff;margin:0}.tab-content .metric-card .metric-change{font-size:.8rem;margin:4px 0 0}.tab-content .metric-card .metric-change.positive{color:#28a745}.tab-content .metric-card .metric-change.negative{color:#dc3545}.tab-content .activity-list{list-style:none;padding:0}.tab-content .activity-list li{padding:8px 12px;background:#f8f9fa;margin-bottom:4px;border-radius:4px;border-left:3px solid #007bff;font-size:.9rem}.tab-content .analytics-section,.tab-content .geo-stats,.tab-content .device-stats{background:#f8f9fa;padding:12px;border-radius:6px;margin:12px 0}.tab-content .analytics-section p,.tab-content .geo-stats p,.tab-content .device-stats p{margin:4px 0;display:flex;justify-content:space-between;font-size:.9rem}.tab-content .analytics-section p strong,.tab-content .geo-stats p strong,.tab-content .device-stats p strong{color:#333}.tab-content .settings-group{margin:16px 0;padding:12px;background:#f8f9fa;border-radius:6px}.tab-content .settings-group h5{margin:0 0 12px}.tab-content .settings-group label{display:block;margin:8px 0;font-size:.9rem;cursor:pointer}.tab-content .settings-group label input[type=checkbox]{margin-right:8px}.tab-content .settings-group .btn-primary{background:#007bff;color:#fff;border:none;padding:6px 12px;border-radius:4px;font-size:.9rem;cursor:pointer;margin-top:8px}.tab-content .settings-group .btn-primary:hover{background:#0056b3}.tab-content .spec-table,.tab-content .data-table{width:100%;border-collapse:collapse;margin:12px 0;font-size:.9rem}.tab-content .spec-table th,.tab-content .spec-table td,.tab-content .data-table th,.tab-content .data-table td{padding:8px 12px;text-align:left;border-bottom:1px solid #e0e0e0}.tab-content .spec-table th,.tab-content .data-table th{background:#f8f9fa;font-weight:600;color:#333}.tab-content .spec-table .positive,.tab-content .data-table .positive{color:#28a745;font-weight:600}.tab-content .spec-table .negative,.tab-content .data-table .negative{color:#dc3545;font-weight:600}.tab-content .chart-container{margin:16px 0}.tab-content .chart-placeholder{display:flex;align-items:flex-end;gap:8px;height:120px;padding:12px;background:#f8f9fa;border-radius:6px;margin:12px 0}.tab-content .chart-placeholder .chart-bar{flex:1;background:linear-gradient(to top,#007bff,#63b3ed);border-radius:2px 2px 0 0;min-height:20px;transition:all .3s ease}.tab-content .chart-placeholder .chart-bar:hover{background:linear-gradient(to top,#0056b3,#4a9eed)}.tab-content .chart-caption{font-size:.85rem;color:#666;text-align:center;margin:8px 0 0}.tab-content .chart-stats{background:#f8f9fa;padding:12px;border-radius:6px;margin:12px 0}.tab-content .chart-stats p{margin:4px 0;font-size:.9rem}.tab-content .export-options{margin:16px 0}.tab-content .export-buttons{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin:12px 0}.tab-content .export-btn{background:#6c757d;color:#fff;border:none;padding:8px 12px;border-radius:4px;font-size:.85rem;cursor:pointer;transition:background .2s ease}.tab-content .export-btn:hover{background:#545b62}.tab-content .export-settings{background:#f8f9fa;padding:12px;border-radius:6px;margin:12px 0}.tab-content .export-settings label{display:block;margin:6px 0;font-size:.9rem}.tab-content .export-settings label input{margin-right:8px}.tab-content .export-settings input[type=date]{padding:4px 8px;border:1px solid #ccc;border-radius:4px;font-size:.85rem}.tab-content .export-preview{background:#e7f3ff;padding:12px;border-radius:6px;border-left:4px solid #007bff;margin:12px 0}.tab-content .export-preview ul{margin:8px 0}.tab-content .code-example{background:#1e1e1e;color:#f8f8f2;padding:12px;border-radius:6px;margin:12px 0;font-family:Courier New,monospace}.tab-content .code-example code{background:none;color:#f8f8f2;font-size:.9rem}.tab-content .info-section .metric-list,.tab-content .details-content .metric-list{background:#f8f9fa;padding:12px;border-radius:6px;margin:12px 0}.tab-content .info-section .metric-list .metric-item,.tab-content .details-content .metric-list .metric-item{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #e0e0e0}.tab-content .info-section .metric-list .metric-item:last-child,.tab-content .details-content .metric-list .metric-item:last-child{border-bottom:none}.tab-content .info-section .metric-list .metric-item .label,.tab-content .details-content .metric-list .metric-item .label{color:#666;font-size:.9rem}.tab-content .info-section .metric-list .metric-item .value,.tab-content .details-content .metric-list .metric-item .value{font-weight:600;color:#333;font-size:.9rem}.tab-content .table-summary{background:#e7f3ff;padding:12px;border-radius:6px;border-left:4px solid #007bff;margin:12px 0}.tab-content .table-summary p{margin:4px 0;font-size:.9rem}.tab-content .alert-section{background:#fff3cd;padding:12px;border:1px solid #ffeaa7;border-radius:6px;margin:16px 0;border-left:4px solid #f39c12}.tab-content .alert-section h6{margin:0 0 8px;color:#856404}.tab-content .alert-section p{margin:0;color:#856404;font-size:.9rem}.tab-content .analytics-insights{background:#f8f9fa;padding:12px;border-radius:6px;margin:16px 0}.tab-content .analytics-insights h6{margin:0 0 12px;color:#333}.tab-content .analytics-insights ul{margin:0;padding-left:20px}.tab-content .analytics-insights ul li{margin-bottom:6px;font-size:.9rem;line-height:1.4}.tab-content .performance-metrics{background:#e7f3ff;padding:10px;border-radius:4px;margin:12px 0;border-left:3px solid #007bff}.tab-content .performance-metrics h6{margin:0 0 6px;font-size:.85rem;color:#333}.tab-content .performance-metrics p{margin:0;font-size:.8rem;color:#666}.tab-content .integration-notes{background:#f8f9fa;padding:10px;border-radius:4px;margin:12px 0;border:1px solid #e0e0e0}.tab-content .integration-notes h6{margin:0 0 6px;font-size:.85rem;color:#333}.tab-content .integration-notes p{margin:0;font-size:.8rem;color:#666;line-height:1.3}.tab-content .performance-indicators{background:#e8f5e8;padding:12px;border-radius:6px;margin:16px 0;border-left:4px solid #28a745}.tab-content .performance-indicators h6{margin:0 0 8px;color:#155724}.tab-content .performance-indicators p{margin:4px 0;font-size:.85rem;color:#155724}.tab-content .funnel-stats{background:#f8f9fa;padding:12px;border-radius:6px;margin:12px 0}.tab-content .funnel-stats p{margin:4px 0;display:flex;justify-content:space-between;font-size:.9rem;padding:4px 0;border-bottom:1px solid #e0e0e0}.tab-content .funnel-stats p:last-child{border-bottom:none}.tab-content .funnel-stats p strong{color:#333}.tab-content .compliance-notice{background:#f8f9fa;padding:12px;border:1px solid #6c757d;border-radius:6px;margin:16px 0}.tab-content .compliance-notice h6{margin:0 0 8px;color:#495057}.tab-content .compliance-notice p{margin:2px 0;font-size:.8rem;color:#6c757d}.tab-content .table-container{overflow-x:auto;margin:12px 0}.tab-content small{font-size:.75rem;color:#666;display:block;margin-top:4px}@media (prefers-color-scheme: dark){.tab-content h4,.tab-content h5,.tab-content h6{color:#f0f0f0}.tab-content h4{border-bottom-color:#4a5568}.tab-content p{color:silver}.tab-content .metric-card,.tab-content .analytics-section,.tab-content .geo-stats,.tab-content .device-stats,.tab-content .settings-group,.tab-content .chart-stats,.tab-content .export-settings{background:#2d3748;border-color:#4a5568}.tab-content .activity-list li{background:#2d3748;border-left-color:#63b3ed}.tab-content .spec-table th,.tab-content .data-table th{background:#2d3748;color:#f0f0f0}.tab-content .spec-table td,.tab-content .data-table td{border-bottom-color:#4a5568}.tab-content .chart-placeholder{background:#2d3748}.tab-content .export-preview,.tab-content .table-summary{background:#2a4365;border-left-color:#63b3ed}.tab-content .export-btn{background:#4a5568}.tab-content .export-btn:hover{background:#2d3748}}@media (max-width: 768px){.grid-item{border-radius:6px}.tab{padding:10px 12px;font-size:13px}.grid-item-content{padding:12px}}@media (prefers-color-scheme: dark){.grid-item{background:#2d3748;border-color:#4a5568;color:#e2e8f0}.grid-item:hover{box-shadow:0 4px 8px #0000004d}.grid-item-header{background:#1a202c;border-bottom-color:#4a5568}.tab{color:#a0aec0}.tab:hover:not(.disabled){background:#007bff33;color:#63b3ed}.tab.active{color:#63b3ed;border-bottom-color:#63b3ed;background:#007bff1a}.tab.disabled{color:#4a5568;background:#ffffff0d}}@media (prefers-contrast: high){.grid-item{border-width:2px;border-color:#000}.tab{border-bottom-width:3px}.tab.active{border-bottom-color:#000}}\n"] }]
        }], ctorParameters: () => [{ type: GridLayoutService }, { type: i0.ChangeDetectorRef }, { type: i0.Renderer2 }], propDecorators: { item: [{
                type: Input
            }], gridConfig: [{
                type: Input
            }], tabChange: [{
                type: Output
            }], itemElement: [{
                type: ViewChild,
                args: ['itemElement', { static: true }]
            }], contentElement: [{
                type: ViewChild,
                args: ['contentElement', { static: false }]
            }] } });

class GridLayoutComponent {
    gridService;
    cdr;
    gridItems;
    config = {};
    items = [];
    autoHeight = true;
    layoutChange = new EventEmitter();
    itemEvent = new EventEmitter();
    configChange = new EventEmitter();
    destroy$ = new Subject();
    state = {
        items: [],
        config: {},
        isDragging: false,
        isResizing: false
    };
    gridsterConfig = {};
    constructor(gridService, cdr) {
        this.gridService = gridService;
        this.cdr = cdr;
    }
    ngOnInit() {
        // Initialize config
        this.gridService.updateConfig(this.config);
        // Set initial items
        if (this.items.length > 0) {
            this.gridService.setItems(this.items);
        }
        // Subscribe to state changes
        this.gridService.state$
            .pipe(takeUntil$1(this.destroy$))
            .subscribe(state => {
            this.state = state;
            this.gridsterConfig = { ...state.config };
            // Set up Gridster event handlers
            this.setupGridsterEvents();
            this.cdr.detectChanges();
            this.layoutChange.emit(state.items);
        });
        // Subscribe to events
        this.gridService.events$
            .pipe(takeUntil$1(this.destroy$))
            .subscribe(event => {
            if (event) {
                this.itemEvent.emit(event);
            }
        });
    }
    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
    }
    setupGridsterEvents() {
        this.gridsterConfig.itemChangeCallback = (item, itemComponent) => {
            this.gridService.onItemChange(item, itemComponent);
        };
        this.gridsterConfig.itemResizeCallback = (item, itemComponent) => {
            this.gridService.onItemResize(item, itemComponent);
        };
        this.gridsterConfig.draggable = {
            ...this.gridsterConfig.draggable,
            start: () => {
                this.state.isDragging = true;
                this.cdr.detectChanges();
            },
            stop: () => {
                this.state.isDragging = false;
                this.cdr.detectChanges();
            }
        };
        this.gridsterConfig.resizable = {
            ...this.gridsterConfig.resizable,
            start: () => {
                this.state.isResizing = true;
                this.cdr.detectChanges();
            },
            stop: () => {
                this.state.isResizing = false;
                this.cdr.detectChanges();
            }
        };
    }
    // Public API methods
    addItem(item) {
        this.gridService.addItem(item);
    }
    removeItem(itemId) {
        this.gridService.removeItem(itemId);
    }
    updateItem(itemId, updates) {
        this.gridService.updateItem(itemId, updates);
    }
    setActiveTab(itemId, tabId) {
        this.gridService.setActiveTab(itemId, tabId);
    }
    updateConfig(newConfig) {
        this.gridService.updateConfig(newConfig);
        this.configChange.emit(this.state.config);
    }
    getLayout() {
        return this.state.items;
    }
    exportLayout() {
        return this.gridService.exportLayout();
    }
    importLayout(layoutJson) {
        this.gridService.importLayout(layoutJson);
    }
    resetLayout() {
        this.gridService.resetLayout();
    }
    fitToContent(itemId) {
        if (itemId) {
            // Fit specific item
            const item = this.state.items.find(i => i.id === itemId);
            if (item && item.heightUnit === 'max-content') {
                // Force height recalculation for the specific item
                const gridItemComponent = this.gridItems.find((comp) => comp.item.id === itemId);
                if (gridItemComponent) {
                    gridItemComponent.recalculateHeight();
                }
            }
        }
        else {
            // Fit all max-content items
            this.state.items
                .filter(item => item.heightUnit === 'max-content')
                .forEach(item => {
                const gridItemComponent = this.gridItems.find((comp) => comp.item.id === item.id);
                if (gridItemComponent) {
                    gridItemComponent.recalculateHeight();
                }
            });
        }
    }
    // Event handlers
    onTabChange(itemId, tabId) {
        this.setActiveTab(itemId, tabId);
        // Trigger height recalculation for the item that changed tabs
        setTimeout(() => {
            this.fitToContent(itemId);
        }, 100);
    }
    // Template helper methods
    trackByItemId(index, item) {
        return item.id;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: GridLayoutComponent, deps: [{ token: GridLayoutService }, { token: i0.ChangeDetectorRef }], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "19.2.14", type: GridLayoutComponent, isStandalone: true, selector: "ds-grid-layout", inputs: { config: "config", items: "items", autoHeight: "autoHeight" }, outputs: { layoutChange: "layoutChange", itemEvent: "itemEvent", configChange: "configChange" }, viewQueries: [{ propertyName: "gridItems", predicate: GridItemComponent, descendants: true }], ngImport: i0, template: "<gridster [options]=\"gridsterConfig\" class=\"grid-layout-container\" [class.dragging]=\"state.isDragging\"\n  [class.resizing]=\"state.isResizing\">\n\n  <gridster-item *ngFor=\"let item of state.items; trackBy: trackByItemId\" [item]=\"item\"\n    [class.max-content-item]=\"item.heightUnit === 'max-content'\"\n    [class.fixed-height-item]=\"item.heightUnit !== 'max-content'\" class=\"gridster-item-wrapper\">\n\n    <ds-grid-item [item]=\"item\" [gridConfig]=\"gridsterConfig\" (tabChange)=\"onTabChange(item.id, $event)\">\n      <ng-content [select]=\"'[data-grid-item=' + item.id + ']'\"></ng-content>\n    </ds-grid-item>\n  </gridster-item>\n</gridster>\n", styles: [".grid-layout-container{width:100%;min-height:70dvh;background:#fafafa;border:1px solid #e0e0e0;border-radius:8px;transition:background-color .2s ease}.grid-layout-container.dragging{background:#f0f8ff}.grid-layout-container.resizing{background:#fff5f5}.grid-layout-container :deep(gridster){background:transparent}.grid-layout-container :deep(gridster-item){transition:all .2s ease}.grid-layout-container :deep(gridster-item).gridster-item-moving{z-index:1000;transform:rotate(2deg) scale(1.02);box-shadow:0 8px 24px #00000040}.grid-layout-container :deep(gridster-item).gridster-item-resizing{z-index:999;box-shadow:0 4px 12px #0003}.grid-layout-container :deep(.gridster-item-content){width:100%;overflow:visible;height:100%}.grid-layout-container :deep(gridster-item.max-content-item){height:auto!important;min-height:fit-content!important}.grid-layout-container :deep(gridster-item.max-content-item) .gridster-item-content{height:auto!important;min-height:fit-content;display:flex;flex-direction:column}.grid-layout-container :deep(gridster-item.max-content-item) .gridster-item-content ds-grid-item{height:auto!important;min-height:fit-content;display:flex;flex-direction:column}.grid-layout-container :deep(gridster-item:not(.max-content-item)) .gridster-item-content{height:100%}.grid-layout-container :deep(gridster-item:not(.max-content-item)) .gridster-item-content ds-grid-item{height:100%}.grid-layout-container :deep(.gridster-item-resizable-handler){background-color:#007bff4d;border:1px solid rgba(0,123,255,.5)}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-se{border-radius:0 0 4px}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-se:after{content:\"\";position:absolute;bottom:2px;right:2px;width:8px;height:8px;background:linear-gradient(-45deg,transparent 40%,#007bff 40%,#007bff 60%,transparent 60%)}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-s,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-n{cursor:row-resize}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-e,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-w{cursor:col-resize}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-ne,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-sw{cursor:nesw-resize}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-nw,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-se{cursor:nwse-resize}.grid-layout-container :deep(.gridster-preview){background:#007bff1a!important;border:2px dashed rgba(0,123,255,.5)!important;border-radius:4px}.grid-layout-container:empty:before{content:\"Drop items here or add them programmatically\";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:#999;font-size:16px;font-weight:500;text-align:center;pointer-events:none}@media (max-width: 768px){.grid-layout-container{border-radius:6px}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-se,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-ne,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-nw,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-sw{width:16px;height:16px}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-s,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-n{height:8px}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-e,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-w{width:8px}}@media (prefers-color-scheme: dark){.grid-layout-container{background:#1a202c;border-color:#4a5568}.grid-layout-container.dragging{background:#2a4365}.grid-layout-container.resizing{background:#4a1c1c}.grid-layout-container :deep(.gridster-item-resizable-handler){background-color:#63b3ed4d;border-color:#63b3ed80}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-se:after{background:linear-gradient(-45deg,transparent 40%,#63b3ed 40%,#63b3ed 60%,transparent 60%)}.grid-layout-container :deep(.gridster-preview){background:#63b3ed1a!important;border-color:#63b3ed80!important}.grid-layout-container:empty:before{color:#a0aec0}}@media (prefers-contrast: high){.grid-layout-container{border-width:2px;border-color:#000}.grid-layout-container :deep(.gridster-item-resizable-handler){background-color:#000;border-color:#000}.grid-layout-container :deep(.gridster-preview){background:#0000001a!important;border-color:#000!important;border-width:3px!important}}@media print{.grid-layout-container{background:transparent;border:none;page-break-inside:avoid}.grid-layout-container :deep(.gridster-item-resizable-handler){display:none}}@media (prefers-reduced-motion: reduce){.grid-layout-container{transition:none}.grid-layout-container :deep(gridster-item){transition:none}}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "directive", type: i2.NgForOf, selector: "[ngFor][ngForOf]", inputs: ["ngForOf", "ngForTrackBy", "ngForTemplate"] }, { kind: "ngmodule", type: GridsterModule }, { kind: "component", type: i3.GridsterComponent, selector: "gridster", inputs: ["options"] }, { kind: "component", type: i3.GridsterItemComponent, selector: "gridster-item", inputs: ["item"], outputs: ["itemInit", "itemChange", "itemResize"] }, { kind: "component", type: GridItemComponent, selector: "ds-grid-item", inputs: ["item", "gridConfig"], outputs: ["tabChange"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: GridLayoutComponent, decorators: [{
            type: Component,
            args: [{ selector: 'ds-grid-layout', standalone: true, imports: [CommonModule, GridsterModule, GridItemComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: "<gridster [options]=\"gridsterConfig\" class=\"grid-layout-container\" [class.dragging]=\"state.isDragging\"\n  [class.resizing]=\"state.isResizing\">\n\n  <gridster-item *ngFor=\"let item of state.items; trackBy: trackByItemId\" [item]=\"item\"\n    [class.max-content-item]=\"item.heightUnit === 'max-content'\"\n    [class.fixed-height-item]=\"item.heightUnit !== 'max-content'\" class=\"gridster-item-wrapper\">\n\n    <ds-grid-item [item]=\"item\" [gridConfig]=\"gridsterConfig\" (tabChange)=\"onTabChange(item.id, $event)\">\n      <ng-content [select]=\"'[data-grid-item=' + item.id + ']'\"></ng-content>\n    </ds-grid-item>\n  </gridster-item>\n</gridster>\n", styles: [".grid-layout-container{width:100%;min-height:70dvh;background:#fafafa;border:1px solid #e0e0e0;border-radius:8px;transition:background-color .2s ease}.grid-layout-container.dragging{background:#f0f8ff}.grid-layout-container.resizing{background:#fff5f5}.grid-layout-container :deep(gridster){background:transparent}.grid-layout-container :deep(gridster-item){transition:all .2s ease}.grid-layout-container :deep(gridster-item).gridster-item-moving{z-index:1000;transform:rotate(2deg) scale(1.02);box-shadow:0 8px 24px #00000040}.grid-layout-container :deep(gridster-item).gridster-item-resizing{z-index:999;box-shadow:0 4px 12px #0003}.grid-layout-container :deep(.gridster-item-content){width:100%;overflow:visible;height:100%}.grid-layout-container :deep(gridster-item.max-content-item){height:auto!important;min-height:fit-content!important}.grid-layout-container :deep(gridster-item.max-content-item) .gridster-item-content{height:auto!important;min-height:fit-content;display:flex;flex-direction:column}.grid-layout-container :deep(gridster-item.max-content-item) .gridster-item-content ds-grid-item{height:auto!important;min-height:fit-content;display:flex;flex-direction:column}.grid-layout-container :deep(gridster-item:not(.max-content-item)) .gridster-item-content{height:100%}.grid-layout-container :deep(gridster-item:not(.max-content-item)) .gridster-item-content ds-grid-item{height:100%}.grid-layout-container :deep(.gridster-item-resizable-handler){background-color:#007bff4d;border:1px solid rgba(0,123,255,.5)}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-se{border-radius:0 0 4px}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-se:after{content:\"\";position:absolute;bottom:2px;right:2px;width:8px;height:8px;background:linear-gradient(-45deg,transparent 40%,#007bff 40%,#007bff 60%,transparent 60%)}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-s,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-n{cursor:row-resize}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-e,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-w{cursor:col-resize}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-ne,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-sw{cursor:nesw-resize}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-nw,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-se{cursor:nwse-resize}.grid-layout-container :deep(.gridster-preview){background:#007bff1a!important;border:2px dashed rgba(0,123,255,.5)!important;border-radius:4px}.grid-layout-container:empty:before{content:\"Drop items here or add them programmatically\";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:#999;font-size:16px;font-weight:500;text-align:center;pointer-events:none}@media (max-width: 768px){.grid-layout-container{border-radius:6px}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-se,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-ne,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-nw,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-sw{width:16px;height:16px}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-s,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-n{height:8px}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-e,.grid-layout-container :deep(.gridster-item-resizable-handler).handle-w{width:8px}}@media (prefers-color-scheme: dark){.grid-layout-container{background:#1a202c;border-color:#4a5568}.grid-layout-container.dragging{background:#2a4365}.grid-layout-container.resizing{background:#4a1c1c}.grid-layout-container :deep(.gridster-item-resizable-handler){background-color:#63b3ed4d;border-color:#63b3ed80}.grid-layout-container :deep(.gridster-item-resizable-handler).handle-se:after{background:linear-gradient(-45deg,transparent 40%,#63b3ed 40%,#63b3ed 60%,transparent 60%)}.grid-layout-container :deep(.gridster-preview){background:#63b3ed1a!important;border-color:#63b3ed80!important}.grid-layout-container:empty:before{color:#a0aec0}}@media (prefers-contrast: high){.grid-layout-container{border-width:2px;border-color:#000}.grid-layout-container :deep(.gridster-item-resizable-handler){background-color:#000;border-color:#000}.grid-layout-container :deep(.gridster-preview){background:#0000001a!important;border-color:#000!important;border-width:3px!important}}@media print{.grid-layout-container{background:transparent;border:none;page-break-inside:avoid}.grid-layout-container :deep(.gridster-item-resizable-handler){display:none}}@media (prefers-reduced-motion: reduce){.grid-layout-container{transition:none}.grid-layout-container :deep(gridster-item){transition:none}}\n"] }]
        }], ctorParameters: () => [{ type: GridLayoutService }, { type: i0.ChangeDetectorRef }], propDecorators: { gridItems: [{
                type: ViewChildren,
                args: [GridItemComponent]
            }], config: [{
                type: Input
            }], items: [{
                type: Input
            }], autoHeight: [{
                type: Input
            }], layoutChange: [{
                type: Output
            }], itemEvent: [{
                type: Output
            }], configChange: [{
                type: Output
            }] } });

class GridLayoutDemoComponent {
    gridLayoutComponent;
    gridConfig = {
        gridType: 'fit',
        compactType: 'none',
        margin: 15,
        outerMargin: true,
        mobileBreakpoint: 640,
        minCols: 1,
        maxCols: 12,
        minRows: 1,
        maxRows: 100,
        fixedColWidth: 280,
        fixedRowHeight: 50, // Much smaller row height for fine-grained control
        draggable: {
            enabled: true,
        },
        resizable: {
            enabled: true,
            handles: {
                s: true,
                e: true,
                n: false,
                w: false,
                se: true,
                ne: false,
                sw: false,
                nw: false
            }
        },
        pushItems: true,
        displayGrid: 'onDrag&Resize',
        // Add callbacks for better control
        itemChangeCallback: (item, itemComponent) => {
            this.onItemChange(item, itemComponent);
        },
        itemResizeCallback: (item, itemComponent) => {
            this.onItemResize(item, itemComponent);
        },
        itemInitCallback: (item, itemComponent) => {
            this.onItemInit(item, itemComponent);
        }
    };
    gridItems = [
        {
            id: 'item-1',
            x: 0,
            y: 0,
            cols: 4,
            rows: 2,
            heightUnit: 'px',
            originalHeight: 200,
            tabs: [
                { id: 'tab1', label: 'Dashboard' },
                { id: 'tab2', label: 'Analytics' },
                { id: 'tab3', label: 'Settings' }
            ],
            activeTabId: 'tab1'
        },
        {
            id: 'item-2',
            x: 4,
            y: 0,
            cols: 4,
            rows: 2,
            heightUnit: 'max-content',
            originalHeight: 'max-content',
            tabs: [
                { id: 'info-tab', label: 'Information' },
                { id: 'details-tab', label: 'Details' }
            ],
            activeTabId: 'info-tab'
        },
        {
            id: 'item-3',
            x: 8,
            y: 0,
            cols: 4,
            rows: 2,
            heightUnit: 'rem',
            originalHeight: 3,
            tabs: [
                { id: 'chart-tab', label: 'Chart' },
                { id: 'table-tab', label: 'Table' },
                { id: 'export-tab', label: 'Export' }
            ],
            activeTabId: 'chart-tab'
        },
        {
            id: 'item-4',
            x: 0,
            y: 2,
            cols: 4,
            rows: 1,
            heightUnit: '%',
            originalHeight: 50
        },
        {
            id: 'item-5',
            cols: 4,
            rows: 2,
            x: 8,
            y: 4,
            heightUnit: 'px',
            originalHeight: 180,
            minItemCols: 3,
            maxItemCols: 8,
            minItemRows: 1,
            maxItemRows: 3
        }
    ];
    events = [];
    currentLayout = [];
    constructor() { }
    ngOnInit() {
        this.currentLayout = [...this.gridItems];
    }
    ngAfterViewInit() {
        // Grid component is now available
        if (this.gridLayoutComponent) {
            console.log('Grid layout component initialized:', this.gridLayoutComponent);
        }
    }
    // Gridster callback methods for real-time height calculation
    onItemChange(item, itemComponent) {
        console.log('Item changed:', item);
        this.recalculateItemHeight(item);
    }
    onItemResize(item, itemComponent) {
        console.log('Item resized:', item);
        this.recalculateItemHeight(item);
    }
    onItemInit(item, itemComponent) {
        console.log('Item initialized:', item);
        // Delay to ensure DOM is ready
        setTimeout(() => {
            this.recalculateItemHeight(item);
        }, 500);
    }
    recalculateItemHeight(item) {
        // Find the corresponding grid item data
        const gridItem = this.gridItems.find(gi => gi.id === item.id);
        if (gridItem && gridItem.heightUnit === 'max-content') {
            // Trigger height recalculation via the grid component
            if (this.gridLayoutComponent) {
                this.gridLayoutComponent.fitToContent(item.id);
            }
        }
    }
    onLayoutChange(items) {
        this.currentLayout = items;
        console.log('Layout changed:', items);
    }
    onItemEvent(event) {
        this.events.unshift(event);
        // Keep only last 10 events
        this.events = this.events.slice(0, 10);
        console.log('Grid event:', event);
    }
    onConfigChange(config) {
        console.log('Config changed:', config);
    }
    addNewItem() {
        const itemId = `item-${Date.now()}`;
        const newItem = {
            id: itemId,
            x: 0,
            y: 0,
            cols: 4,
            rows: 3,
            heightUnit: 'max-content',
            originalHeight: 'max-content',
            tabs: [
                { id: 'content-tab', label: 'Content' },
                { id: 'settings-tab', label: 'Settings' }
            ],
            activeTabId: 'content-tab'
        };
        // Add to local array
        this.gridItems = [...this.gridItems, newItem];
        // Add to grid component
        if (this.gridLayoutComponent) {
            this.gridLayoutComponent.addItem(newItem);
        }
        // Update current layout
        this.currentLayout = [...this.gridItems];
        console.log('✅ Added new item:', itemId, 'Total items:', this.gridItems.length);
    }
    removeLastItem() {
        if (this.gridItems.length > 0) {
            const lastItem = this.gridItems[this.gridItems.length - 1];
            // Remove from local array
            this.gridItems = this.gridItems.slice(0, -1);
            // Remove from grid component
            if (this.gridLayoutComponent) {
                this.gridLayoutComponent.removeItem(lastItem.id);
            }
            // Update current layout
            this.currentLayout = [...this.gridItems];
            console.log('🗑️ Removed item:', lastItem.id, 'Remaining items:', this.gridItems.length);
        }
        else {
            console.log('⚠️ No items to remove');
        }
    }
    toggleCollisionPrevention() {
        this.gridConfig = {
            ...this.gridConfig,
            pushItems: !this.gridConfig.pushItems
        };
        // Update the grid component configuration
        if (this.gridLayoutComponent) {
            this.gridLayoutComponent.updateConfig(this.gridConfig);
        }
    }
    toggleCompactType() {
        const compactTypes = ['none', 'compactUp', 'compactLeft', 'compactUp&Left'];
        const currentIndex = compactTypes.indexOf(this.gridConfig.compactType);
        const nextIndex = (currentIndex + 1) % compactTypes.length;
        this.gridConfig = {
            ...this.gridConfig,
            compactType: compactTypes[nextIndex]
        };
        // Update the grid component configuration
        if (this.gridLayoutComponent) {
            this.gridLayoutComponent.updateConfig(this.gridConfig);
        }
    }
    exportLayout() {
        try {
            let layout;
            if (this.gridLayoutComponent) {
                layout = this.gridLayoutComponent.exportLayout();
            }
            else {
                layout = JSON.stringify(this.currentLayout, null, 2);
            }
            console.log('📤 Exported layout:', layout);
            // Create enhanced export data with metadata
            const exportData = {
                metadata: {
                    exportDate: new Date().toISOString(),
                    itemCount: this.gridItems.length,
                    gridConfig: {
                        fixedRowHeight: this.gridConfig.fixedRowHeight,
                        fixedColWidth: this.gridConfig.fixedColWidth,
                        margin: this.gridConfig.margin
                    }
                },
                layout: JSON.parse(layout)
            };
            // For demo purposes, download as JSON file
            const enhancedLayout = JSON.stringify(exportData, null, 2);
            const blob = new Blob([enhancedLayout], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `grid-layout-${new Date().toISOString().split('T')[0]}.json`;
            a.click();
            URL.revokeObjectURL(url);
            // Show success message
            console.log('✅ Layout exported successfully!', {
                filename: a.download,
                itemCount: this.gridItems.length,
                fileSize: new Blob([enhancedLayout]).size + ' bytes'
            });
        }
        catch (error) {
            console.error('❌ Failed to export layout:', error);
            alert('Failed to export layout. Please check the console for details.');
        }
    }
    resetLayout() {
        // First reset the grid component layout
        if (this.gridLayoutComponent) {
            this.gridLayoutComponent.resetLayout();
        }
        // Then update the local items array
        this.gridItems = [
            {
                id: 'reset-item-1',
                x: 0,
                y: 0,
                cols: 6,
                rows: 3,
                heightUnit: 'max-content',
                originalHeight: 'max-content',
                tabs: [
                    { id: 'welcome-tab', label: 'Welcome' },
                    { id: 'info-tab', label: 'Information' }
                ],
                activeTabId: 'welcome-tab'
            },
            {
                id: 'reset-item-2',
                x: 6,
                y: 0,
                cols: 6,
                rows: 2,
                heightUnit: 'px',
                originalHeight: 150,
                tabs: [
                    { id: 'chart-tab', label: 'Chart' }
                ],
                activeTabId: 'chart-tab'
            }
        ];
        // Add the new items to the grid
        if (this.gridLayoutComponent) {
            this.gridItems.forEach(item => {
                this.gridLayoutComponent.addItem(item);
            });
        }
        // Update current layout for tracking
        this.currentLayout = [...this.gridItems];
        console.log('Layout reset successfully with', this.gridItems.length, 'items');
    }
    // Demo content getters
    getItemTitle(itemId) {
        const titles = {
            'item-1': 'Dashboard Widget',
            'item-2': 'Dynamic Height Content',
            'item-3': 'Chart Widget',
            'item-4': 'Percentage Height (50%)',
            'item-5': 'Constrained Item'
        };
        return titles[itemId] || `Dynamic Item ${itemId}`;
    }
    getItemContent(itemId) {
        const content = {
            'item-1': 'This is dashboard content with various widgets and metrics.',
            'item-2': 'This item uses max-content height, automatically resizing to fit content.',
            'item-3': 'Analytics data showing charts, graphs, and statistical information.',
            'item-4': 'This item uses percentage-based height sizing.',
            'item-5': 'This item has min/max size constraints. Try resizing it!'
        };
        return content[itemId] || 'This item was added dynamically with full grid features.';
    }
    getTabContent(itemId, tabId) {
        const tabContent = {
            'item-1': {
                'tab1': `
          <h4>📊 Dashboard Overview</h4>
          <p>Welcome to your comprehensive business intelligence dashboard! This central hub provides real-time monitoring of all critical performance indicators, enabling data-driven decision making. Track revenue streams, user engagement, conversion funnels, and operational metrics through intuitive visualizations and automated reporting systems that update every minute.</p>

          <div class="metrics-grid">
            <div class="metric-card">
              <h5>💰 Total Revenue</h5>
              <p class="metric-value">$2,847,329</p>
              <p class="metric-change positive">+18.7% from last month</p>
              <small>Target: $2.5M (113.9% achieved)</small>
            </div>
            <div class="metric-card">
              <h5>👥 Active Users</h5>
              <p class="metric-value">48,234</p>
              <p class="metric-change positive">+23.4% from last week</p>
              <small>Daily average: 6,890 users</small>
            </div>
            <div class="metric-card">
              <h5>📈 Conversion Rate</h5>
              <p class="metric-value">4.87%</p>
              <p class="metric-change positive">+0.9% from yesterday</p>
              <small>Industry avg: 3.2% (152% above)</small>
            </div>
            <div class="metric-card">
              <h5>🎯 Customer Satisfaction</h5>
              <p class="metric-value">94.2%</p>
              <p class="metric-change positive">+2.1% this quarter</p>
              <small>Based on 1,847 surveys</small>
            </div>
          </div>

          <h5>📋 Recent Business Activities</h5>
          <ul class="activity-list">
            <li>🔔 Enterprise contract signed: $125,000 annual value</li>
            <li>💳 Premium subscription upgrade: user_premium_789</li>
            <li>🛠️ Critical system maintenance completed successfully</li>
            <li>📧 Marketing campaign launched: Q4 Holiday Promotion</li>
            <li>📊 Monthly financial report generated and distributed</li>
            <li>🎉 Milestone achieved: 50,000 registered users</li>
            <li>🔐 Security audit passed with excellent rating</li>
          </ul>

          <div class="alert-section">
            <h6>⚠️ Attention Required</h6>
            <p>Server capacity at 85% - consider scaling infrastructure. Customer support queue has 23 pending tickets requiring immediate attention.</p>
          </div>
        `,
                'tab2': `
          <h4>📈 Advanced Analytics Intelligence</h4>
          <p>Dive deep into comprehensive user behavior analytics, traffic acquisition patterns, and sophisticated conversion tracking. This advanced analytics suite provides granular insights into customer journeys, enabling precise optimization strategies. Monitor real-time engagement metrics, cohort analysis, and predictive modeling to anticipate market trends and user preferences with statistical confidence intervals.</p>

          <h5>🎯 Core Performance Metrics</h5>
          <div class="analytics-section">
            <p><strong>Total Page Views:</strong> 2,847,692 (↑ 27.8% MoM)</p>
            <p><strong>Unique Visitors:</strong> 189,423 (↑ 19.5% WoW)</p>
            <p><strong>Bounce Rate:</strong> 24.7% (↓ 5.8% improvement)</p>
            <p><strong>Avg Session Duration:</strong> 7m 45s (↑ 18.9%)</p>
            <p><strong>Pages per Session:</strong> 4.2 (↑ 0.7 pages)</p>
            <p><strong>Goal Completion Rate:</strong> 12.8% (↑ 3.1%)</p>
          </div>

          <h5>🌍 Global Traffic Distribution</h5>
          <div class="geo-stats">
            <p>🇺🇸 United States: 42.8% (1,218,437 users)</p>
            <p>🇬🇧 United Kingdom: 16.4% (467,012 users)</p>
            <p>🇨🇦 Canada: 11.2% (318,945 users)</p>
            <p>🇦🇺 Australia: 9.7% (276,341 users)</p>
            <p>🇩🇪 Germany: 8.1% (230,592 users)</p>
            <p>🇫🇷 France: 5.3% (150,834 users)</p>
            <p>🌏 Other Countries: 6.5% (185,279 users)</p>
          </div>

          <h5>📱 Device & Browser Intelligence</h5>
          <div class="device-stats">
            <p>💻 Desktop: 54.7% (Chrome 67%, Safari 18%, Firefox 15%)</p>
            <p>📱 Mobile: 38.9% (iOS 52%, Android 48%)</p>
            <p>📟 Tablet: 6.4% (iPad 78%, Android tablets 22%)</p>
          </div>

          <h5>📊 Conversion Funnel Analysis</h5>
          <div class="funnel-stats">
            <p><strong>Landing Page Views:</strong> 2,847,692</p>
            <p><strong>Product Page Views:</strong> 1,423,846 (50.0% conversion)</p>
            <p><strong>Add to Cart:</strong> 284,769 (20.0% conversion)</p>
            <p><strong>Checkout Started:</strong> 142,385 (50.0% conversion)</p>
            <p><strong>Purchase Completed:</strong> 85,431 (60.0% conversion)</p>
          </div>
        `,
                'tab3': `
          <h4>⚙️ Advanced System Configuration</h4>
          <p>Comprehensive system administration panel offering granular control over application behavior, user experience customization, security protocols, and operational parameters. Configure enterprise-grade settings including authentication methods, data retention policies, API rate limiting, and automated backup schedules. Access advanced features like custom branding, white-label options, and integration management for seamless workflow optimization.</p>

          <div class="settings-group">
            <h5>🎨 User Interface Preferences</h5>
            <label><input type="checkbox" checked> Enable dark mode theme</label><br>
            <label><input type="checkbox"> Activate compact layout view</label><br>
            <label><input type="checkbox" checked> Display smooth animations</label><br>
            <label><input type="checkbox"> High contrast accessibility mode</label><br>
            <label><input type="checkbox" checked> Show advanced tooltips</label><br>
            <label><input type="checkbox"> Enable keyboard shortcuts</label><br>
            <label><input type="checkbox" checked> Auto-save preferences</label>
          </div>

          <div class="settings-group">
            <h5>🔔 Communication & Alerts</h5>
            <label><input type="checkbox" checked> Real-time email notifications</label><br>
            <label><input type="checkbox" checked> Browser push notifications</label><br>
            <label><input type="checkbox"> SMS critical alerts</label><br>
            <label><input type="checkbox" checked> Weekly performance reports</label><br>
            <label><input type="checkbox"> Monthly analytics summary</label><br>
            <label><input type="checkbox" checked> System maintenance alerts</label><br>
            <label><input type="checkbox"> Marketing communications</label>
          </div>

          <div class="settings-group">
            <h5>🔒 Security & Authentication</h5>
            <label><input type="checkbox" checked> Multi-factor authentication (MFA)</label><br>
            <label><input type="checkbox" checked> Login location alerts</label><br>
            <label><input type="checkbox" checked> Auto session timeout (30 min)</label><br>
            <label><input type="checkbox"> Device trust management</label><br>
            <label><input type="checkbox" checked> Password complexity requirements</label><br>
            <button class="btn-primary">Update Password Policy</button>
            <button class="btn-secondary">Configure SSO</button>
          </div>

          <div class="settings-group">
            <h5>📊 Data & Privacy Controls</h5>
            <label><input type="checkbox" checked> Analytics data collection</label><br>
            <label><input type="checkbox"> Third-party integrations</label><br>
            <label><input type="checkbox" checked> GDPR compliance mode</label><br>
            <label><input type="checkbox"> Data export automation</label><br>
            <p><small>Last backup: Today at 3:45 AM | Next scheduled: Tomorrow at 3:45 AM</small></p>
          </div>
        `
            },
            'item-2': {
                'info-tab': `
          <h4>📋 Dynamic Height Information Center</h4>
          <p><strong>Experience intelligent auto-sizing technology in action!</strong> This demonstration showcases our revolutionary max-content height system that dynamically adjusts grid item dimensions based on real-time content analysis. The sophisticated algorithm monitors DOM changes, calculates optimal spacing, and seamlessly transitions between different content layouts while maintaining visual consistency and optimal user experience across all viewport sizes.</p>

          <div class="info-section">
            <h5>🎯 Core Functionality</h5>
            <p>This advanced grid component implements cutting-edge responsive design principles with intelligent content analysis. The system continuously monitors content changes and automatically recalculates optimal dimensions to ensure perfect content fitting without manual intervention or layout breaks.</p>

            <h5>✨ Advanced Features</h5>
            <ul>
              <li>🤖 AI-powered automatic height calculation with predictive sizing</li>
              <li>🎬 Buttery-smooth transitions with hardware acceleration</li>
              <li>📱 Content-aware responsive sizing across all devices</li>
              <li>♿ WCAG 2.1 AA accessibility compliance with screen reader support</li>
              <li>⚡ High-performance rendering with minimal reflow operations</li>
              <li>🔧 Real-time DOM mutation observation and response</li>
              <li>📐 Sub-pixel perfect layout calculations</li>
            </ul>

            <h5>🔧 Technical Implementation</h5>
            <p>Our implementation leverages modern web APIs including ResizeObserver for efficient DOM monitoring, CSS Grid for flexible layouts, and Angular's OnPush change detection for optimal performance. The component calculates height requirements and updates grid rows automatically.</p>

            <div class="code-example">
              <code>heightUnit: 'max-content' | calculateDynamicHeight()</code>
            </div>

            <div class="performance-metrics">
              <h6>📊 Performance Metrics</h6>
              <p><strong>Response Time:</strong> ~16ms | <strong>Memory Impact:</strong> 0.3KB | <strong>CPU Usage:</strong> 0.1%</p>
            </div>
          </div>
        `,
                'details-tab': `
          <h4>📊 Comprehensive Technical Deep-Dive</h4>
          <p>This extensive technical documentation contains substantially more detailed content specifically engineered to demonstrate our sophisticated dynamic height adjustment capabilities. Every element is meticulously crafted to showcase how the grid system intelligently adapts to varying content volumes while maintaining optimal performance, visual hierarchy, and user experience standards across diverse implementation scenarios.</p>

          <div class="details-content">
            <h5>📈 Real-Time Performance Analytics</h5>
            <div class="metric-list">
              <div class="metric-item">
                <span class="label">Average Response Time:</span>
                <span class="value">12.7ms</span>
              </div>
              <div class="metric-item">
                <span class="label">Peak Throughput:</span>
                <span class="value">15,750 req/sec</span>
              </div>
              <div class="metric-item">
                <span class="label">Error Rate (24h):</span>
                <span class="value">0.007%</span>
              </div>
              <div class="metric-item">
                <span class="label">System Uptime:</span>
                <span class="value">99.987%</span>
              </div>
              <div class="metric-item">
                <span class="label">Memory Usage:</span>
                <span class="value">847MB / 2GB</span>
              </div>
              <div class="metric-item">
                <span class="label">Cache Hit Rate:</span>
                <span class="value">94.3%</span>
              </div>
            </div>

            <h5>🛠️ Comprehensive Technical Architecture</h5>
            <table class="spec-table">
              <tr><td>Primary Framework:</td><td>Angular 19.2+ with Ivy Renderer</td></tr>
              <tr><td>Grid Engine:</td><td>Angular Gridster2 v19.0+ (Performance Optimized)</td></tr>
              <tr><td>Styling System:</td><td>SCSS with CSS Grid & Flexbox Hybrid</td></tr>
              <tr><td>Animation Engine:</td><td>CSS Transforms with Hardware Acceleration</td></tr>
              <tr><td>Accessibility:</td><td>WCAG 2.1 AA Compliant + ARIA Support</td></tr>
              <tr><td>Browser Support:</td><td>Chrome 90+, Firefox 88+, Safari 14+, Edge 90+</td></tr>
              <tr><td>Mobile Compatibility:</td><td>iOS 14+, Android 10+ with Touch Gestures</td></tr>
              <tr><td>Bundle Size:</td><td>47.2KB gzipped (Tree-shakeable)</td></tr>
            </table>

            <h5>🎨 Advanced Design System Principles</h5>
            <p>Our component architecture adheres to enterprise-grade design methodologies and industry best practices:</p>
            <ul>
              <li><strong>🎯 Responsive-First:</strong> Mobile-first approach with progressive enhancement for larger viewports</li>
              <li><strong>♿ Universal Accessibility:</strong> Complete keyboard navigation, screen reader optimization, and high contrast support</li>
              <li><strong>⚡ Performance Optimized:</strong> Virtual scrolling, lazy loading, and efficient change detection strategies</li>
              <li><strong>🔧 Highly Configurable:</strong> 50+ configuration options with TypeScript intellisense support</li>
              <li><strong>🎨 Design Token Integration:</strong> Seamless integration with design systems and theme customization</li>
              <li><strong>🔄 State Management:</strong> Reactive state updates with RxJS observables and immutable data structures</li>
              <li><strong>📱 Touch-Optimized:</strong> Native touch gestures with momentum scrolling and haptic feedback</li>
            </ul>

            <h5>📝 Implementation Best Practices & Guidelines</h5>
            <p>Essential considerations for optimal max-content height implementation:</p>
            <ol>
              <li><strong>Content Structure:</strong> Maintain semantic HTML hierarchy with proper heading levels and ARIA landmarks</li>
              <li><strong>Performance Optimization:</strong> Implement content virtualization for large datasets (>1000 items)</li>
              <li><strong>Mobile Responsiveness:</strong> Test across device breakpoints with both portrait and landscape orientations</li>
              <li><strong>Content Length Validation:</strong> Establish reasonable content limits to prevent excessive height expansion</li>
              <li><strong>Spacing Consistency:</strong> Use design tokens for margins, padding, and typography scales</li>
              <li><strong>Animation Performance:</strong> Leverage will-change CSS property for smooth height transitions</li>
              <li><strong>Accessibility Testing:</strong> Validate with screen readers and keyboard navigation patterns</li>
            </ol>

            <div class="integration-notes">
              <h6>🔗 Integration Compatibility</h6>
              <p><strong>State Management:</strong> NgRx, Akita, NGXS | <strong>UI Libraries:</strong> Angular Material, PrimeNG, Ant Design</p>
              <p><strong>Testing:</strong> Jest, Cypress, Playwright | <strong>Documentation:</strong> Storybook, Compodoc</p>
            </div>
          </div>
        `
            },
            'item-3': {
                'chart-tab': `
          <h4>📊 Advanced Interactive Analytics Dashboard</h4>
          <p>Immerse yourself in comprehensive data visualization featuring cutting-edge interactive charts, real-time analytics, and sophisticated business intelligence tools. Our advanced charting engine provides dynamic data representation with customizable visualizations, multi-dimensional analysis capabilities, and predictive modeling features. Experience seamless interaction with hover effects, drill-down functionality, and exportable insights for strategic decision-making across all business verticals.</p>

          <div class="chart-container">
            <h5>📈 Multi-Period Revenue Analysis & Forecasting</h5>
            <div class="chart-placeholder">
              <div class="chart-bar" style="height: 45%"></div>
              <div class="chart-bar" style="height: 67%"></div>
              <div class="chart-bar" style="height: 38%"></div>
              <div class="chart-bar" style="height: 89%"></div>
              <div class="chart-bar" style="height: 72%"></div>
              <div class="chart-bar" style="height: 91%"></div>
              <div class="chart-bar" style="height: 96%"></div>
              <div class="chart-bar" style="height: 87%"></div>
              <div class="chart-bar" style="height: 93%"></div>
              <div class="chart-bar" style="height: 99%"></div>
            </div>
            <p class="chart-caption">12-month revenue progression showing exponential growth pattern (+47.8% quarterly increase)</p>
          </div>

          <div class="chart-stats">
            <h5>📊 Comprehensive Performance Metrics</h5>
            <p><strong>Peak Revenue Month:</strong> $127,850 (December) - Record Breaking Performance</p>
            <p><strong>Lowest Performance:</strong> $38,200 (March) - Post-Holiday Adjustment</p>
            <p><strong>Annual Average:</strong> $74,320 (↑ 28.7% vs previous year)</p>
            <p><strong>Growth Trajectory:</strong> Accelerating upward trend (+47.8% YoY)</p>
            <p><strong>Volatility Index:</strong> 12.4% (Low risk profile, stable growth)</p>
            <p><strong>Forecast Next Quarter:</strong> $156,000 (AI-predicted with 89% confidence)</p>
            <p><strong>Market Comparison:</strong> +284% above industry average</p>
          </div>

          <div class="analytics-insights">
            <h6>🔍 AI-Powered Business Intelligence</h6>
            <ul>
              <li>📊 Strong correlation detected between marketing spend and revenue (R² = 0.87)</li>
              <li>🎯 Customer acquisition cost decreased by 23% while retention improved to 94%</li>
              <li>📱 Mobile traffic contributes 68% of total conversions (up from 45% last year)</li>
              <li>🌟 Premium tier subscriptions show 340% higher lifetime value than basic plans</li>
              <li>⚡ Page load speed optimization resulted in 15% conversion rate boost</li>
            </ul>
          </div>
        `,
                'table-tab': `
          <h4>📋 Advanced Data Analytics Table</h4>
          <p>Comprehensive enterprise-grade data table featuring advanced sorting algorithms, multi-column filtering capabilities, real-time data synchronization, and intelligent pagination. This sophisticated data management interface provides granular insights into business metrics with customizable views, export functionality, and automated reporting features. Experience seamless data manipulation with column resizing, conditional formatting, and drill-down capabilities for in-depth analysis.</p>

          <div class="table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Product Tier</th>
                  <th>Monthly Sales</th>
                  <th>Revenue (USD)</th>
                  <th>Growth Rate</th>
                  <th>Market Share</th>
                  <th>Customer Rating</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>🎯 Professional Plan</td>
                  <td>8,247</td>
                  <td>$847,329</td>
                  <td class="positive">+28.5%</td>
                  <td>42.3%</td>
                  <td>⭐ 4.8/5</td>
                </tr>
                <tr>
                  <td>⭐ Premium Enterprise</td>
                  <td>3,856</td>
                  <td>$1,234,567</td>
                  <td class="positive">+34.7%</td>
                  <td>31.2%</td>
                  <td>⭐ 4.9/5</td>
                </tr>
                <tr>
                  <td>💼 Enterprise Platinum</td>
                  <td>1,892</td>
                  <td>$2,456,890</td>
                  <td class="positive">+45.2%</td>
                  <td>18.7%</td>
                  <td>⭐ 5.0/5</td>
                </tr>
                <tr>
                  <td>🆓 Community Edition</td>
                  <td>47,234</td>
                  <td>$0</td>
                  <td class="positive">+67.8%</td>
                  <td>N/A</td>
                  <td>⭐ 4.2/5</td>
                </tr>
                <tr>
                  <td>🚀 Startup Package</td>
                  <td>5,432</td>
                  <td>$456,789</td>
                  <td class="positive">+19.4%</td>
                  <td>12.8%</td>
                  <td>⭐ 4.6/5</td>
                </tr>
                <tr>
                  <td>🏢 Corporate Suite</td>
                  <td>987</td>
                  <td>$3,789,012</td>
                  <td class="positive">+52.1%</td>
                  <td>8.9%</td>
                  <td>⭐ 4.9/5</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="table-summary">
            <h5>📊 Comprehensive Business Intelligence Summary</h5>
            <p><strong>Total Monthly Sales Volume:</strong> 67,648 units (↑ 35.2% vs previous period)</p>
            <p><strong>Total Monthly Revenue:</strong> $8,784,587 (↑ 41.7% quarter-over-quarter)</p>
            <p><strong>Average Order Value:</strong> $129.87 (↑ $23.45 improvement)</p>
            <p><strong>Overall Conversion Rate:</strong> 12.45% (Industry leading performance)</p>
            <p><strong>Customer Satisfaction:</strong> 4.7/5 average rating (Based on 15,847 reviews)</p>
            <p><strong>Market Position:</strong> #1 in enterprise segment, #2 overall market share</p>
            <p><strong>Retention Rate:</strong> 94.3% (12-month rolling average)</p>
            <p><strong>Net Promoter Score:</strong> 68 (Exceptional customer loyalty)</p>
          </div>

          <div class="performance-indicators">
            <h6>🎯 Key Performance Indicators</h6>
            <p><strong>Revenue per Customer:</strong> $2,847 | <strong>Churn Rate:</strong> 5.7% | <strong>Lifetime Value:</strong> $18,920</p>
            <p><strong>Customer Acquisition Cost:</strong> $247 | <strong>Monthly Recurring Revenue:</strong> $8.7M</p>
          </div>
        `,
                'export-tab': `
          <h4>💾 Advanced Data Export & Integration Hub</h4>
          <p>Comprehensive enterprise-grade data export and integration platform featuring automated report generation, scheduled exports, API integrations, and custom formatting options. Our sophisticated export engine supports multiple file formats, advanced filtering criteria, and real-time data synchronization. Experience seamless integration with external business intelligence tools, CRM systems, and analytics platforms through our robust API infrastructure and webhook delivery mechanisms.</p>

          <div class="export-options">
            <h5>📄 Professional Export Formats</h5>
            <div class="export-buttons">
              <button class="export-btn">📊 Excel Advanced (.xlsx)</button>
              <button class="export-btn">📄 Executive PDF Report</button>
              <button class="export-btn">📝 CSV with Metadata</button>
              <button class="export-btn">🔗 REST API Endpoint</button>
              <button class="export-btn">📈 PowerBI Dataset</button>
              <button class="export-btn">🐘 PostgreSQL Dump</button>
              <button class="export-btn">☁️ AWS S3 Integration</button>
              <button class="export-btn">📧 Email Automation</button>
            </div>
          </div>

          <div class="export-settings">
            <h5>⚙️ Advanced Export Configuration</h5>
            <label><input type="checkbox" checked> Include column headers and descriptions</label><br>
            <label><input type="checkbox" checked> Include interactive charts and visualizations</label><br>
            <label><input type="checkbox" checked> Include raw data with calculations</label><br>
            <label><input type="checkbox" checked> Include executive summary and insights</label><br>
            <label><input type="checkbox"> Include audit trail and change logs</label><br>
            <label><input type="checkbox" checked> Include data validation rules</label><br>
            <label><input type="checkbox"> Include sensitive PII data (requires admin approval)</label><br>
            <label><input type="checkbox" checked> Apply data encryption (AES-256)</label><br>

            <h6>📅 Flexible Date Range Selection</h6>
            <p><strong>Preset Ranges:</strong> Last 7 days | Last 30 days | This Quarter | This Year | Custom Range</p>
            <input type="date" value="2024-01-01">
            <span> to </span>
            <input type="date" value="2024-12-31">

            <h6>🎯 Data Filtering & Segmentation</h6>
            <p><strong>Filter by:</strong> Product category, Revenue threshold, Geographic region, Customer segment</p>
          </div>

          <div class="export-preview">
            <h5>👀 Comprehensive Export Preview</h5>
            <p>Your customized export package will include:</p>
            <ul>
              <li>📊 247,847 validated data points across 15 data sources</li>
              <li>📈 32 interactive charts with drill-down capabilities</li>
              <li>📋 Executive summary with AI-generated insights</li>
              <li>📝 Complete metadata, timestamps, and data lineage</li>
              <li>🔍 Data quality metrics and validation reports</li>
              <li>📱 Mobile-optimized dashboard links</li>
              <li>🔐 Security audit trail and access logs</li>
              <li>⚡ Real-time refresh capability (Pro tier)</li>
            </ul>
            <p><strong>Estimated file size:</strong> 47.8 MB | <strong>Processing time:</strong> ~3 minutes</p>
            <p><strong>Export scheduled for:</strong> Next business day 09:00 AM EST</p>
            <p><strong>Delivery method:</strong> Secure download link + Email notification</p>
          </div>

          <div class="compliance-notice">
            <h6>🛡️ Data Compliance & Security</h6>
            <p><strong>Compliance:</strong> GDPR, CCPA, SOX, HIPAA certified | <strong>Encryption:</strong> End-to-end AES-256</p>
            <p><strong>Retention:</strong> 90 days secure storage | <strong>Audit:</strong> Full trail available</p>
          </div>
        `
            }
        };
        return tabContent[itemId]?.[tabId] || this.getDefaultTabContent(itemId, tabId);
    }
    // Methods referenced in the HTML template
    getDashboardContent() {
        return 'This is dashboard content with various widgets and metrics.';
    }
    getMaxContentExample() {
        return `This item uses max-content height, which means it will automatically resize to fit the content.

    You can add more content here and watch the grid item grow:
    • Dynamic height adjustment
    • Automatic layout updates
    • Smooth transitions
    • Responsive behavior

    This is particularly useful for:
    - Chat interfaces
    - Comment sections
    - Dynamic forms
    - Content that changes size`;
    }
    getCurrentTime() {
        return new Date().toLocaleTimeString();
    }
    getDefaultTabContent(itemId, tabId) {
        // Default content for dynamically added items or reset items
        const defaults = {
            'welcome-tab': `
        <h4>🎉 Welcome to Grid Layout Demo!</h4>
        <p>This is a fresh grid layout that demonstrates the power of our dynamic grid system. You can:</p>
        <ul>
          <li>✨ Drag and drop items to rearrange the layout</li>
          <li>📏 Resize items by dragging the corners</li>
          <li>🔄 Switch between tabs to see content changes</li>
          <li>➕ Add new items dynamically</li>
          <li>🗑️ Remove items as needed</li>
          <li>📤 Export your layout configuration</li>
          <li>🔄 Reset to start over</li>
        </ul>
        <p><strong>This demo showcases:</strong> Collision detection, dynamic height adjustment, responsive design, and smooth animations!</p>
      `,
            'info-tab': `
        <h4>ℹ️ Grid Information</h4>
        <p>This is additional information about the grid system and its capabilities.</p>
        <p>The grid automatically handles:</p>
        <ul>
          <li>Content-aware height adjustments</li>
          <li>Collision prevention and item pushing</li>
          <li>Responsive behavior across devices</li>
          <li>Smooth transitions and animations</li>
        </ul>
      `,
            'chart-tab': `
        <h4>📊 Sample Chart Data</h4>
        <p>This area could contain charts, graphs, or other data visualizations.</p>
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); height: 100px; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; margin: 16px 0;">
          <strong>Chart Placeholder</strong>
        </div>
        <p>Features: Interactive charts, real-time updates, export capabilities</p>
      `,
            'content-tab': `
        <h4>📝 Dynamic Content</h4>
        <p>This is a dynamically added grid item that demonstrates the full capabilities of our grid system.</p>
        <p>Key features include:</p>
        <ul>
          <li>Automatic height adjustment based on content</li>
          <li>Tab-based content organization</li>
          <li>Drag and drop functionality</li>
          <li>Resize capabilities</li>
          <li>Collision detection</li>
        </ul>
        <p>Try switching tabs or resizing this item to see the dynamic behavior in action!</p>
      `,
            'settings-tab': `
        <h4>⚙️ Item Settings</h4>
        <p>Configure this grid item's behavior and appearance:</p>
        <div style="margin: 16px 0;">
          <label style="display: block; margin: 8px 0;"><input type="checkbox" checked> Enable dynamic height</label>
          <label style="display: block; margin: 8px 0;"><input type="checkbox"> Lock position</label>
          <label style="display: block; margin: 8px 0;"><input type="checkbox" checked> Allow resizing</label>
          <label style="display: block; margin: 8px 0;"><input type="checkbox"> Auto-collapse when empty</label>
        </div>
        <p><strong>Height Unit:</strong> max-content</p>
        <p><strong>Position:</strong> Auto-arranged</p>
      `
        };
        return defaults[tabId] || `
      <h4>📋 ${tabId}</h4>
      <p>Content for <strong>${itemId}</strong> in tab <strong>${tabId}</strong>.</p>
      <p>This is default content generated for this tab. You can customize this content by updating the grid item configuration.</p>
      <p>The grid system supports:</p>
      <ul>
        <li>Multiple content types (text, images, forms, charts)</li>
        <li>Dynamic height adjustment</li>
        <li>Responsive design</li>
        <li>Interactive elements</li>
      </ul>
    `;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: GridLayoutDemoComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "19.2.14", type: GridLayoutDemoComponent, isStandalone: true, selector: "ds-grid-layout-demo", viewQueries: [{ propertyName: "gridLayoutComponent", first: true, predicate: ["gridLayout"], descendants: true }], ngImport: i0, template: "<div class=\"demo-container\">\n  <h1>Grid Layout Demo - Enhanced Rich Content</h1>\n\n  <!-- Control Panel -->\n  <div class=\"control-panel\">\n    <h3>Controls</h3>\n    <div class=\"controls\">\n      <button (click)=\"addNewItem()\" class=\"btn btn-primary\">Add Item</button>\n      <button (click)=\"removeLastItem()\" class=\"btn btn-secondary\">Remove Last</button>\n      <button (click)=\"toggleCollisionPrevention()\" class=\"btn btn-outline\">\n        {{ gridConfig.pushItems ? 'Disable' : 'Enable' }} Push Items\n      </button>\n      <button (click)=\"toggleCompactType()\" class=\"btn btn-outline\">\n        Compact: {{ gridConfig.compactType || 'None' }}\n      </button>\n      <button (click)=\"exportLayout()\" class=\"btn btn-success\">Export Layout</button>\n      <button (click)=\"resetLayout()\" class=\"btn btn-danger\">Reset Layout</button>\n    </div>\n  </div>\n\n  <!-- Configuration Display -->\n  <div class=\"config-display\">\n    <h3>Current Configuration</h3>\n    <div class=\"config-details\">\n      <div class=\"config-item\">\n        <span class=\"config-label\">Grid Type:</span>\n        <span class=\"config-value\">{{ gridConfig.gridType }}</span>\n      </div>\n      <div class=\"config-item\">\n        <span class=\"config-label\">Compact Type:</span>\n        <span class=\"config-value\">{{ gridConfig.compactType || 'None' }}</span>\n      </div>\n      <div class=\"config-item\">\n        <span class=\"config-label\">Fixed Row Height:</span>\n        <span class=\"config-value\">{{ gridConfig.fixedRowHeight }}px</span>\n      </div>\n      <div class=\"config-item\">\n        <span class=\"config-label\">Fixed Col Width:</span>\n        <span class=\"config-value\">{{ gridConfig.fixedColWidth }}px</span>\n      </div>\n      <div class=\"config-item\">\n        <span class=\"config-label\">Push Items:</span>\n        <span class=\"config-value\">{{ gridConfig.pushItems ? 'Enabled' : 'Disabled' }}</span>\n      </div>\n    </div>\n  </div>\n\n  <!-- Grid Layout -->\n  <div class=\"grid-demo\">\n    <h3>Interactive Grid Layout with Dynamic Heights</h3>\n    <ds-grid-layout #gridLayout [config]=\"gridConfig\" [items]=\"gridItems\" [autoHeight]=\"true\"\n      (layoutChange)=\"onLayoutChange($event)\" (itemEvent)=\"onItemEvent($event)\" (configChange)=\"onConfigChange($event)\">\n\n      <!-- Item 1 Content -->\n      <div data-grid-item=\"item-1\" class=\"demo-content\">\n        <div class=\"content-section\">\n          <h4>Dashboard Widget</h4>\n          <p>{{ getDashboardContent() }}</p>\n          <div class=\"metrics\">\n            <div class=\"metric\">\n              <span class=\"value\">1,234</span>\n              <span class=\"label\">Users</span>\n            </div>\n            <div class=\"metric\">\n              <span class=\"value\">5,678</span>\n              <span class=\"label\">Views</span>\n            </div>\n            <div class=\"metric\">\n              <span class=\"value\">$9,012</span>\n              <span class=\"label\">Revenue</span>\n            </div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Item 2 Content (Max Content Height) -->\n      <div data-grid-item=\"item-2\" class=\"demo-content\">\n        <div class=\"content-section\">\n          <h4>Dynamic Height Content</h4>\n          <p>{{ getMaxContentExample() }}</p>\n        </div>\n      </div>\n\n      <!-- Item 3 Content -->\n      <div data-grid-item=\"item-3\" class=\"demo-content\">\n        <div class=\"content-section\">\n          <h4>Chart Widget</h4>\n          <div class=\"chart-placeholder\">\n            <div class=\"chart-bar\" style=\"height: 60%\"></div>\n            <div class=\"chart-bar\" style=\"height: 80%\"></div>\n            <div class=\"chart-bar\" style=\"height: 40%\"></div>\n            <div class=\"chart-bar\" style=\"height: 90%\"></div>\n            <div class=\"chart-bar\" style=\"height: 70%\"></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Item 4 Content -->\n      <div data-grid-item=\"item-4\" class=\"demo-content\">\n        <div class=\"content-section\">\n          <h4>Percentage Height (50%)</h4>\n          <p>This item uses percentage-based height sizing.</p>\n        </div>\n      </div>\n\n      <!-- Item 5 Content -->\n      <div data-grid-item=\"item-5\" class=\"demo-content\">\n        <div class=\"content-section\">\n          <h4>Constrained Item</h4>\n          <p>This item has min/max size constraints. Try resizing it!</p>\n          <ul>\n            <li>Min width: 3 columns</li>\n            <li>Max width: 8 columns</li>\n            <li>Min height: 120px</li>\n            <li>Max height: 300px</li>\n          </ul>\n        </div>\n      </div>\n\n      <!-- Dynamic Items Content -->\n      <div *ngFor=\"let item of gridItems.slice(5)\" [attr.data-grid-item]=\"item.id\" class=\"demo-content\">\n        <div class=\"content-section\">\n          <h4>Dynamic Item {{ item.id }}</h4>\n          <p>This item was added dynamically. It supports tabs and all grid features.</p>\n        </div>\n      </div>\n    </ds-grid-layout>\n  </div>\n\n  <!-- Event Log -->\n  <div class=\"event-log\">\n    <h3>Recent Events</h3>\n    <div class=\"events\" *ngIf=\"events.length > 0; else noEvents\">\n      <div *ngFor=\"let event of events\" class=\"event\" [class]=\"'event-' + event.type\">\n        <span class=\"event-type\">{{ event.type }}</span>\n        <span class=\"event-item\">{{ event.itemId }}</span>\n        <span class=\"event-data\" *ngIf=\"event.data\">{{ event.data | json }}</span>\n        <span class=\"event-time\">{{ getCurrentTime() }}</span>\n      </div>\n    </div>\n    <ng-template #noEvents>\n      <p class=\"no-events\">No events yet. Try interacting with the grid items!</p>\n    </ng-template>\n  </div>\n\n  <!-- Features List -->\n  <div class=\"features\">\n    <h3>Features Demonstrated</h3>\n    <div class=\"feature-grid\">\n      <div class=\"feature\">\n        <h4>\u2705 Drag & Drop</h4>\n        <p>Items can be dragged to new positions with collision detection</p>\n      </div>\n      <div class=\"feature\">\n        <h4>\u2705 Resize</h4>\n        <p>Items can be resized with constraints and multiple handle positions</p>\n      </div>\n      <div class=\"feature\">\n        <h4>\u2705 Collision Push</h4>\n        <p>Items push others out of the way when collision prevention is enabled</p>\n      </div>\n      <div class=\"feature\">\n        <h4>\u2705 Multiple Tabs</h4>\n        <p>Grid items support tabbed content with dynamic switching</p>\n      </div>\n      <div class=\"feature\">\n        <h4>\u2705 Dynamic Height</h4>\n        <p>Support for px, %, rem, and max-content height units</p>\n      </div>\n      <div class=\"feature\">\n        <h4>\u2705 Auto Layout</h4>\n        <p>Automatic positioning and compacting of items</p>\n      </div>\n    </div>\n  </div>\n</div>\n", styles: [".demo-container{max-width:1400px;margin:0 auto;padding:20px;font-family:Segoe UI,Tahoma,Geneva,Verdana,sans-serif}h1{text-align:center;color:#333;margin-bottom:30px;font-size:2.5rem;font-weight:300}h3{color:#555;margin-bottom:15px;font-size:1.4rem;font-weight:500}h4{color:#666;margin-bottom:10px;font-size:1.1rem;font-weight:600}.control-panel{background:#f8f9fa;border:1px solid #e9ecef;border-radius:8px;padding:20px;margin-bottom:20px}.control-panel .controls{display:flex;gap:10px;flex-wrap:wrap}.control-panel .btn{padding:8px 16px;border:none;border-radius:4px;cursor:pointer;font-size:14px;font-weight:500;transition:all .2s ease;white-space:nowrap}.control-panel .btn.btn-primary{background:#007bff;color:#fff}.control-panel .btn.btn-primary:hover{background:#0056b3}.control-panel .btn.btn-secondary{background:#6c757d;color:#fff}.control-panel .btn.btn-secondary:hover{background:#545b62}.control-panel .btn.btn-outline{background:transparent;color:#007bff;border:1px solid #007bff}.control-panel .btn.btn-outline:hover{background:#007bff;color:#fff}.control-panel .btn.btn-success{background:#28a745;color:#fff}.control-panel .btn.btn-success:hover{background:#1e7e34}.control-panel .btn.btn-danger{background:#dc3545;color:#fff}.control-panel .btn.btn-danger:hover{background:#c82333}.config-display{background:#f8f9fa;border:1px solid #e9ecef;border-radius:8px;padding:20px;margin-bottom:20px}.config-display .config-details{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;margin-top:15px}.config-display .config-item{display:flex;justify-content:space-between;align-items:center;background:#fff;padding:12px 16px;border-radius:6px;border:1px solid #dee2e6;transition:border-color .2s ease}.config-display .config-item:hover{border-color:#007bff}.config-display .config-item .config-label{font-weight:600;color:#495057;font-size:14px}.config-display .config-item .config-value{font-family:Consolas,Monaco,Courier New,monospace;background:#e9ecef;padding:4px 10px;border-radius:4px;color:#007bff;font-size:13px;font-weight:600}.config-display pre{background:#fff;border:1px solid #dee2e6;border-radius:4px;padding:15px;margin:0;font-size:12px;overflow-x:auto;white-space:pre-wrap}.grid-demo{margin-bottom:30px}.grid-demo h3{margin-bottom:20px}.demo-content{height:100%;display:flex;flex-direction:column}.content-section{flex:1;padding:0;display:flex;flex-direction:column}.content-section h4{margin-top:0;margin-bottom:15px;color:#333}.content-section p{margin-bottom:15px;line-height:1.6;color:#666;font-size:14px}.content-section ul{margin:0;padding-left:20px}.content-section ul li{margin-bottom:5px;color:#666;font-size:14px}.metrics{display:flex;gap:20px;margin-top:auto;flex-wrap:wrap}.metric{display:flex;flex-direction:column;align-items:center;padding:15px;background:#f8f9fa;border-radius:6px;min-width:80px}.metric .value{font-size:1.5rem;font-weight:700;color:#007bff;margin-bottom:4px}.metric .label{font-size:.85rem;color:#666;text-transform:uppercase;letter-spacing:.5px}.chart-placeholder{display:flex;align-items:flex-end;gap:8px;height:100px;padding:20px 0;margin-top:auto}.chart-bar{flex:1;background:linear-gradient(to top,#007bff,#63b3ed);border-radius:2px 2px 0 0;min-height:20px;transition:all .3s ease}.chart-bar:hover{background:linear-gradient(to top,#0056b3,#4a9eed)}.event-log{background:#f8f9fa;border:1px solid #e9ecef;border-radius:8px;padding:20px;margin-bottom:20px}.event-log .events{max-height:300px;overflow-y:auto}.event-log .event{display:flex;gap:15px;padding:10px;margin-bottom:8px;background:#fff;border:1px solid #dee2e6;border-radius:4px;font-size:13px;align-items:center}.event-log .event.event-drag{border-left:4px solid #007bff}.event-log .event.event-resize{border-left:4px solid #28a745}.event-log .event.event-drop{border-left:4px solid #17a2b8}.event-log .event.event-resizeStop{border-left:4px solid #20c997}.event-log .event.event-tabChange{border-left:4px solid #ffc107}.event-log .event .event-type{font-weight:600;text-transform:uppercase;min-width:80px}.event-log .event .event-item{color:#666;min-width:100px}.event-log .event .event-data{flex:1;color:#555;font-family:monospace;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.event-log .event .event-time{color:#999;font-size:11px;min-width:80px;text-align:right}.event-log .no-events{text-align:center;color:#999;font-style:italic;padding:40px}.features{background:#f8f9fa;border:1px solid #e9ecef;border-radius:8px;padding:20px}.features .feature-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px}.features .feature{background:#fff;border:1px solid #dee2e6;border-radius:6px;padding:20px}.features .feature h4{margin-top:0;margin-bottom:10px;color:#28a745;font-size:1rem}.features .feature p{margin:0;color:#666;font-size:14px;line-height:1.5}@media (max-width: 768px){.demo-container{padding:15px}h1{font-size:2rem}.control-panel .controls,.metrics{justify-content:center}.feature-grid{grid-template-columns:1fr}.event{flex-direction:column;align-items:flex-start!important;gap:8px!important}.event .event-time{text-align:left!important}}@media (max-width: 480px){.demo-container{padding:10px}.control-panel,.config-display,.event-log,.features{padding:15px}.btn{padding:6px 12px;font-size:13px}}@media (prefers-color-scheme: dark){.demo-container{background:#1a1a1a;color:#e0e0e0}h1,h3,h4{color:#f0f0f0}.control-panel,.config-display,.event-log,.features{background:#2d2d2d;border-color:#444}.config-display pre,.feature,.event{background:#1e1e1e;border-color:#444;color:#e0e0e0}.metric{background:#1e1e1e}.content-section h4{color:#f0f0f0}.content-section p,.content-section li{color:silver}}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "directive", type: i2.NgForOf, selector: "[ngFor][ngForOf]", inputs: ["ngForOf", "ngForTrackBy", "ngForTemplate"] }, { kind: "directive", type: i2.NgIf, selector: "[ngIf]", inputs: ["ngIf", "ngIfThen", "ngIfElse"] }, { kind: "pipe", type: i2.JsonPipe, name: "json" }, { kind: "component", type: GridLayoutComponent, selector: "ds-grid-layout", inputs: ["config", "items", "autoHeight"], outputs: ["layoutChange", "itemEvent", "configChange"] }] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: GridLayoutDemoComponent, decorators: [{
            type: Component,
            args: [{ selector: 'ds-grid-layout-demo', standalone: true, imports: [CommonModule, GridLayoutComponent], template: "<div class=\"demo-container\">\n  <h1>Grid Layout Demo - Enhanced Rich Content</h1>\n\n  <!-- Control Panel -->\n  <div class=\"control-panel\">\n    <h3>Controls</h3>\n    <div class=\"controls\">\n      <button (click)=\"addNewItem()\" class=\"btn btn-primary\">Add Item</button>\n      <button (click)=\"removeLastItem()\" class=\"btn btn-secondary\">Remove Last</button>\n      <button (click)=\"toggleCollisionPrevention()\" class=\"btn btn-outline\">\n        {{ gridConfig.pushItems ? 'Disable' : 'Enable' }} Push Items\n      </button>\n      <button (click)=\"toggleCompactType()\" class=\"btn btn-outline\">\n        Compact: {{ gridConfig.compactType || 'None' }}\n      </button>\n      <button (click)=\"exportLayout()\" class=\"btn btn-success\">Export Layout</button>\n      <button (click)=\"resetLayout()\" class=\"btn btn-danger\">Reset Layout</button>\n    </div>\n  </div>\n\n  <!-- Configuration Display -->\n  <div class=\"config-display\">\n    <h3>Current Configuration</h3>\n    <div class=\"config-details\">\n      <div class=\"config-item\">\n        <span class=\"config-label\">Grid Type:</span>\n        <span class=\"config-value\">{{ gridConfig.gridType }}</span>\n      </div>\n      <div class=\"config-item\">\n        <span class=\"config-label\">Compact Type:</span>\n        <span class=\"config-value\">{{ gridConfig.compactType || 'None' }}</span>\n      </div>\n      <div class=\"config-item\">\n        <span class=\"config-label\">Fixed Row Height:</span>\n        <span class=\"config-value\">{{ gridConfig.fixedRowHeight }}px</span>\n      </div>\n      <div class=\"config-item\">\n        <span class=\"config-label\">Fixed Col Width:</span>\n        <span class=\"config-value\">{{ gridConfig.fixedColWidth }}px</span>\n      </div>\n      <div class=\"config-item\">\n        <span class=\"config-label\">Push Items:</span>\n        <span class=\"config-value\">{{ gridConfig.pushItems ? 'Enabled' : 'Disabled' }}</span>\n      </div>\n    </div>\n  </div>\n\n  <!-- Grid Layout -->\n  <div class=\"grid-demo\">\n    <h3>Interactive Grid Layout with Dynamic Heights</h3>\n    <ds-grid-layout #gridLayout [config]=\"gridConfig\" [items]=\"gridItems\" [autoHeight]=\"true\"\n      (layoutChange)=\"onLayoutChange($event)\" (itemEvent)=\"onItemEvent($event)\" (configChange)=\"onConfigChange($event)\">\n\n      <!-- Item 1 Content -->\n      <div data-grid-item=\"item-1\" class=\"demo-content\">\n        <div class=\"content-section\">\n          <h4>Dashboard Widget</h4>\n          <p>{{ getDashboardContent() }}</p>\n          <div class=\"metrics\">\n            <div class=\"metric\">\n              <span class=\"value\">1,234</span>\n              <span class=\"label\">Users</span>\n            </div>\n            <div class=\"metric\">\n              <span class=\"value\">5,678</span>\n              <span class=\"label\">Views</span>\n            </div>\n            <div class=\"metric\">\n              <span class=\"value\">$9,012</span>\n              <span class=\"label\">Revenue</span>\n            </div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Item 2 Content (Max Content Height) -->\n      <div data-grid-item=\"item-2\" class=\"demo-content\">\n        <div class=\"content-section\">\n          <h4>Dynamic Height Content</h4>\n          <p>{{ getMaxContentExample() }}</p>\n        </div>\n      </div>\n\n      <!-- Item 3 Content -->\n      <div data-grid-item=\"item-3\" class=\"demo-content\">\n        <div class=\"content-section\">\n          <h4>Chart Widget</h4>\n          <div class=\"chart-placeholder\">\n            <div class=\"chart-bar\" style=\"height: 60%\"></div>\n            <div class=\"chart-bar\" style=\"height: 80%\"></div>\n            <div class=\"chart-bar\" style=\"height: 40%\"></div>\n            <div class=\"chart-bar\" style=\"height: 90%\"></div>\n            <div class=\"chart-bar\" style=\"height: 70%\"></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Item 4 Content -->\n      <div data-grid-item=\"item-4\" class=\"demo-content\">\n        <div class=\"content-section\">\n          <h4>Percentage Height (50%)</h4>\n          <p>This item uses percentage-based height sizing.</p>\n        </div>\n      </div>\n\n      <!-- Item 5 Content -->\n      <div data-grid-item=\"item-5\" class=\"demo-content\">\n        <div class=\"content-section\">\n          <h4>Constrained Item</h4>\n          <p>This item has min/max size constraints. Try resizing it!</p>\n          <ul>\n            <li>Min width: 3 columns</li>\n            <li>Max width: 8 columns</li>\n            <li>Min height: 120px</li>\n            <li>Max height: 300px</li>\n          </ul>\n        </div>\n      </div>\n\n      <!-- Dynamic Items Content -->\n      <div *ngFor=\"let item of gridItems.slice(5)\" [attr.data-grid-item]=\"item.id\" class=\"demo-content\">\n        <div class=\"content-section\">\n          <h4>Dynamic Item {{ item.id }}</h4>\n          <p>This item was added dynamically. It supports tabs and all grid features.</p>\n        </div>\n      </div>\n    </ds-grid-layout>\n  </div>\n\n  <!-- Event Log -->\n  <div class=\"event-log\">\n    <h3>Recent Events</h3>\n    <div class=\"events\" *ngIf=\"events.length > 0; else noEvents\">\n      <div *ngFor=\"let event of events\" class=\"event\" [class]=\"'event-' + event.type\">\n        <span class=\"event-type\">{{ event.type }}</span>\n        <span class=\"event-item\">{{ event.itemId }}</span>\n        <span class=\"event-data\" *ngIf=\"event.data\">{{ event.data | json }}</span>\n        <span class=\"event-time\">{{ getCurrentTime() }}</span>\n      </div>\n    </div>\n    <ng-template #noEvents>\n      <p class=\"no-events\">No events yet. Try interacting with the grid items!</p>\n    </ng-template>\n  </div>\n\n  <!-- Features List -->\n  <div class=\"features\">\n    <h3>Features Demonstrated</h3>\n    <div class=\"feature-grid\">\n      <div class=\"feature\">\n        <h4>\u2705 Drag & Drop</h4>\n        <p>Items can be dragged to new positions with collision detection</p>\n      </div>\n      <div class=\"feature\">\n        <h4>\u2705 Resize</h4>\n        <p>Items can be resized with constraints and multiple handle positions</p>\n      </div>\n      <div class=\"feature\">\n        <h4>\u2705 Collision Push</h4>\n        <p>Items push others out of the way when collision prevention is enabled</p>\n      </div>\n      <div class=\"feature\">\n        <h4>\u2705 Multiple Tabs</h4>\n        <p>Grid items support tabbed content with dynamic switching</p>\n      </div>\n      <div class=\"feature\">\n        <h4>\u2705 Dynamic Height</h4>\n        <p>Support for px, %, rem, and max-content height units</p>\n      </div>\n      <div class=\"feature\">\n        <h4>\u2705 Auto Layout</h4>\n        <p>Automatic positioning and compacting of items</p>\n      </div>\n    </div>\n  </div>\n</div>\n", styles: [".demo-container{max-width:1400px;margin:0 auto;padding:20px;font-family:Segoe UI,Tahoma,Geneva,Verdana,sans-serif}h1{text-align:center;color:#333;margin-bottom:30px;font-size:2.5rem;font-weight:300}h3{color:#555;margin-bottom:15px;font-size:1.4rem;font-weight:500}h4{color:#666;margin-bottom:10px;font-size:1.1rem;font-weight:600}.control-panel{background:#f8f9fa;border:1px solid #e9ecef;border-radius:8px;padding:20px;margin-bottom:20px}.control-panel .controls{display:flex;gap:10px;flex-wrap:wrap}.control-panel .btn{padding:8px 16px;border:none;border-radius:4px;cursor:pointer;font-size:14px;font-weight:500;transition:all .2s ease;white-space:nowrap}.control-panel .btn.btn-primary{background:#007bff;color:#fff}.control-panel .btn.btn-primary:hover{background:#0056b3}.control-panel .btn.btn-secondary{background:#6c757d;color:#fff}.control-panel .btn.btn-secondary:hover{background:#545b62}.control-panel .btn.btn-outline{background:transparent;color:#007bff;border:1px solid #007bff}.control-panel .btn.btn-outline:hover{background:#007bff;color:#fff}.control-panel .btn.btn-success{background:#28a745;color:#fff}.control-panel .btn.btn-success:hover{background:#1e7e34}.control-panel .btn.btn-danger{background:#dc3545;color:#fff}.control-panel .btn.btn-danger:hover{background:#c82333}.config-display{background:#f8f9fa;border:1px solid #e9ecef;border-radius:8px;padding:20px;margin-bottom:20px}.config-display .config-details{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;margin-top:15px}.config-display .config-item{display:flex;justify-content:space-between;align-items:center;background:#fff;padding:12px 16px;border-radius:6px;border:1px solid #dee2e6;transition:border-color .2s ease}.config-display .config-item:hover{border-color:#007bff}.config-display .config-item .config-label{font-weight:600;color:#495057;font-size:14px}.config-display .config-item .config-value{font-family:Consolas,Monaco,Courier New,monospace;background:#e9ecef;padding:4px 10px;border-radius:4px;color:#007bff;font-size:13px;font-weight:600}.config-display pre{background:#fff;border:1px solid #dee2e6;border-radius:4px;padding:15px;margin:0;font-size:12px;overflow-x:auto;white-space:pre-wrap}.grid-demo{margin-bottom:30px}.grid-demo h3{margin-bottom:20px}.demo-content{height:100%;display:flex;flex-direction:column}.content-section{flex:1;padding:0;display:flex;flex-direction:column}.content-section h4{margin-top:0;margin-bottom:15px;color:#333}.content-section p{margin-bottom:15px;line-height:1.6;color:#666;font-size:14px}.content-section ul{margin:0;padding-left:20px}.content-section ul li{margin-bottom:5px;color:#666;font-size:14px}.metrics{display:flex;gap:20px;margin-top:auto;flex-wrap:wrap}.metric{display:flex;flex-direction:column;align-items:center;padding:15px;background:#f8f9fa;border-radius:6px;min-width:80px}.metric .value{font-size:1.5rem;font-weight:700;color:#007bff;margin-bottom:4px}.metric .label{font-size:.85rem;color:#666;text-transform:uppercase;letter-spacing:.5px}.chart-placeholder{display:flex;align-items:flex-end;gap:8px;height:100px;padding:20px 0;margin-top:auto}.chart-bar{flex:1;background:linear-gradient(to top,#007bff,#63b3ed);border-radius:2px 2px 0 0;min-height:20px;transition:all .3s ease}.chart-bar:hover{background:linear-gradient(to top,#0056b3,#4a9eed)}.event-log{background:#f8f9fa;border:1px solid #e9ecef;border-radius:8px;padding:20px;margin-bottom:20px}.event-log .events{max-height:300px;overflow-y:auto}.event-log .event{display:flex;gap:15px;padding:10px;margin-bottom:8px;background:#fff;border:1px solid #dee2e6;border-radius:4px;font-size:13px;align-items:center}.event-log .event.event-drag{border-left:4px solid #007bff}.event-log .event.event-resize{border-left:4px solid #28a745}.event-log .event.event-drop{border-left:4px solid #17a2b8}.event-log .event.event-resizeStop{border-left:4px solid #20c997}.event-log .event.event-tabChange{border-left:4px solid #ffc107}.event-log .event .event-type{font-weight:600;text-transform:uppercase;min-width:80px}.event-log .event .event-item{color:#666;min-width:100px}.event-log .event .event-data{flex:1;color:#555;font-family:monospace;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.event-log .event .event-time{color:#999;font-size:11px;min-width:80px;text-align:right}.event-log .no-events{text-align:center;color:#999;font-style:italic;padding:40px}.features{background:#f8f9fa;border:1px solid #e9ecef;border-radius:8px;padding:20px}.features .feature-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px}.features .feature{background:#fff;border:1px solid #dee2e6;border-radius:6px;padding:20px}.features .feature h4{margin-top:0;margin-bottom:10px;color:#28a745;font-size:1rem}.features .feature p{margin:0;color:#666;font-size:14px;line-height:1.5}@media (max-width: 768px){.demo-container{padding:15px}h1{font-size:2rem}.control-panel .controls,.metrics{justify-content:center}.feature-grid{grid-template-columns:1fr}.event{flex-direction:column;align-items:flex-start!important;gap:8px!important}.event .event-time{text-align:left!important}}@media (max-width: 480px){.demo-container{padding:10px}.control-panel,.config-display,.event-log,.features{padding:15px}.btn{padding:6px 12px;font-size:13px}}@media (prefers-color-scheme: dark){.demo-container{background:#1a1a1a;color:#e0e0e0}h1,h3,h4{color:#f0f0f0}.control-panel,.config-display,.event-log,.features{background:#2d2d2d;border-color:#444}.config-display pre,.feature,.event{background:#1e1e1e;border-color:#444;color:#e0e0e0}.metric{background:#1e1e1e}.content-section h4{color:#f0f0f0}.content-section p,.content-section li{color:silver}}\n"] }]
        }], ctorParameters: () => [], propDecorators: { gridLayoutComponent: [{
                type: ViewChild,
                args: ['gridLayout']
            }] } });

class GridLayoutModule {
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: GridLayoutModule, deps: [], target: i0.ɵɵFactoryTarget.NgModule });
    static ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "19.2.14", ngImport: i0, type: GridLayoutModule, imports: [CommonModule,
            GridsterModule,
            GridLayoutComponent,
            GridItemComponent,
            GridLayoutDemoComponent], exports: [GridLayoutComponent,
            GridItemComponent,
            GridLayoutDemoComponent] });
    static ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: GridLayoutModule, providers: [
            GridLayoutService
        ], imports: [CommonModule,
            GridsterModule,
            GridLayoutComponent,
            GridItemComponent,
            GridLayoutDemoComponent] });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "19.2.14", ngImport: i0, type: GridLayoutModule, decorators: [{
            type: NgModule,
            args: [{
                    imports: [
                        CommonModule,
                        GridsterModule,
                        GridLayoutComponent,
                        GridItemComponent,
                        GridLayoutDemoComponent,
                    ],
                    exports: [
                        GridLayoutComponent,
                        GridItemComponent,
                        GridLayoutDemoComponent
                    ],
                    providers: [
                        GridLayoutService
                    ]
                }]
        }] });

/*
 * Public API Surface of ds
 */
// Components

/**
 * Generated bundle index. Do not edit.
 */

export { ButtonComponent, GridItemComponent, GridLayoutComponent, GridLayoutDemoComponent, GridLayoutModule, GridLayoutService, InputComponent };
//# sourceMappingURL=afq-ds.mjs.map
