/**
* DevExpress Analytics (js/dx-analytics-core.d.ts)
* Version:  26.2.3
* Build date: Dec 15, 2026
* Copyright (c) 2012 - 2026 Developer Express Inc. ALL RIGHTS RESERVED
* License: https://www.devexpress.com/Support/EULAs/
*/
declare module DevExpress.Analytics.Serializer.Native {
    import IDisposableViewModel = DevExpress.Analytics.Utils.IDisposableViewModel;
    import EventPropertyManager = DevExpress.Analytics.Utils.EventPropertyManager;
    import ISerializableModel = DevExpress.Analytics.Utils.ISerializableModel;
    import ISerializationInfo = DevExpress.Analytics.Utils.ISerializationInfo;
    import ISerializationInfoArray = DevExpress.Analytics.Utils.ISerializationInfoArray;
    import IGlobalSubscribableValue = DevExpress.Analytics.Internal.IGlobalSubscribableValue;
    import Disposable = DevExpress.Analytics.Utils.Disposable;
    import DisposableViewModel = DevExpress.Analytics.Utils.DisposableViewModel;
    import EventManager = DevExpress.Analytics.Utils.EventManager;
    import IObjectPropertiesViewModel = DevExpress.Analytics.Widgets.IObjectPropertiesViewModel;
    import IPropertyGridEditorViewModel = DevExpress.Analytics.Widgets.IPropertyGridEditorViewModel;
    import ICollectionEditorViewModel = DevExpress.Analytics.Widgets.Internal.ICollectionEditorViewModel;
    import ICollectionItemWrapperViewModel = DevExpress.Analytics.Widgets.Internal.ICollectionItemWrapperViewModel;
    import IEditorViewModel = DevExpress.Analytics.Widgets.IEditorViewModel;
    import IActionViewModel = DevExpress.Analytics.Utils.IActionViewModel;
    import ISelectBoxActionViewModel = DevExpress.Analytics.Utils.ISelectBoxActionViewModel;
    import IColorPickerEditorViewModel = DevExpress.Analytics.Widgets.IColorPickerEditorViewModel;
    import IFieldListEditorViewModel = DevExpress.Analytics.Widgets.IFieldListEditorViewModel;
    import ITabPanelViewModel = DevExpress.Analytics.Utils.ITabPanelViewModel;
    type AllPropertiesChangedEvents<T = any> = {
        propertyChanged: PropertyChangedEventArgs<T> | ArrayPropertyChangedEventArgs<T>;
    };
    export type PropertyChangedEvents<T = any> = AllPropertiesChangedEvents<T> & SinglePropertyChangedEvents<T>;
    export type PropertyChangedEventArgs<T = any> = {
        propertyName: keyof T & string;
        oldValue: unknown;
        newValue: unknown;
    };
    export type ArrayPropertyChangedEventArgs<T = any> = PropertyChangedEventArgs<T> & {
        added: {
            item: unknown;
            index: number;
        }[];
        removed: {
            item: unknown;
            index: number;
        }[];
    };
    export function addDirtyMarker(model: object, propertyName: string, markDirty: () => void): () => void;
    export function markDirtyDependents(model: object, propertyName: string): void;
    export const stableReadKey = "__stableRead";
    export function isStableRead(read: unknown): boolean;
    export function valuesArePrimitiveAndEqual(oldValue: unknown, newValue: unknown): boolean;
    export function diffArrays<TItem>(oldValue: unknown, newValue: unknown): {
        added: Array<{
            item: TItem;
            index: number;
        }>;
        removed: Array<{
            item: TItem;
            index: number;
        }>;
    };
    export {};
    export interface IModel {
        events: DevExpress.Analytics.Utils.EventPropertyManager<this>;
        onPropertyChanged(args: PropertyChangedEventArgs): void;
    }
    export function isNativeModel(model: unknown): model is IModel;
    export interface IViewModel<T = unknown> extends IDisposableViewModel {
        getModel?: () => T;
    }
    export function isViewModel<T>(value: unknown): value is IViewModel<T>;
    export function resolveModel<T>(value: T | IViewModel<T>): T;
    type ViewModelOf<T> = T extends IRenderingModel<infer U> ? U : T;
    export function resolveViewModel<T = unknown>(value: T): ViewModelOf<T>;
    export function toViewModel<T extends IViewModel>(model: IRenderingModel<T>): T;
    export function mapToViewModels<T extends IViewModel>(models: IRenderingModel<T>[]): T[];
    export interface IRenderingModelBase<T extends IViewModel = IViewModel> {
        getViewModel(): T;
    }
    export interface IRenderingModel<T extends IViewModel = IViewModel> extends IRenderingModelBase<T> {
        rendersViewModel?(): boolean;
    }
    export function isRenderingModel<T extends IViewModel = IViewModel>(model: unknown): model is IRenderingModel<T>;
    export type SubscribableProperties<T = unknown> = Array<keyof T & string> | "*";
    export type SubscribableProperty<T = any> = {
        model: T;
        properties: SubscribableProperties<T>;
    };
    export {};
    export function updateViewModel(model: IModel, args: PropertyChangedEventArgs | ArrayPropertyChangedEventArgs): void;
    export function _updateViewModelWithChunks(model: IModel, args: PropertyChangedEventArgs | ArrayPropertyChangedEventArgs): void;
    export interface IModelSerializerOptions {
        useRefs: boolean;
        serializeDate?: (date: Date, type: string) => string;
    }
    export interface IModelSerializer {
        deserialize(viewModel: DevExpress.Analytics.Utils.ISerializableModel, model: any, serializationsInfo?: DevExpress.Analytics.Utils.ISerializationInfoArray): void;
        serialize(viewModel: DevExpress.Analytics.Utils.ISerializableModel, serializationsInfo?: DevExpress.Analytics.Utils.ISerializationInfoArray, refs?: any): any;
        deserializeDefaultValue(modelPropertyInfo: DevExpress.Analytics.Utils.ISerializationInfo): any;
        createObjectByInfo(info: DevExpress.Analytics.Utils.ISerializationInfoArray): DevExpress.Analytics.Utils.ISerializableModel;
        nativeSerializerWithSharedRefs(): IModelSerializer;
        shareRefsWith(target: IModelSerializer): void;
        _collectLinksAndEnumRefs(model: any, internalModel?: any, propertyPath?: string[]): void;
        engineType: EngineType;
        setProperty<T>(model: object, propertyName: string, newVal: T): T;
        unwrapPropertyValue(value: unknown): unknown;
    }
    export interface IModelSerializerRef {
        linkObjTable: {
            setRef: (ref: number) => void;
            obj: any;
        }[];
        objects: any[];
    }
    export const _nativeSerializerDiagnostics: {
        throwOnSubscribableValue: boolean;
    };
    export class ModelSerializer implements IModelSerializer {
        engineType: EngineType;
        private _options;
        private _refTable;
        createObjectByInfo(info: DevExpress.Analytics.Utils.ISerializationInfoArray): DevExpress.Analytics.Utils.ISerializableModel;
        private _linkTable;
        private linkObjects;
        wrapPropertyValue(value: unknown): unknown;
        wrapPropertyArrayValue(value: unknown[]): unknown[];
        unwrapPropertyValue(value: unknown): unknown;
        private _getModel;
        private _collectLinks;
        private _enumRefs;
        _collectLinksAndEnumRefs(model: any, internalModel?: any, propertyPath?: any[]): void;
        constructor(options?: IModelSerializerOptions);
        shareRefsWith(target: ModelSerializer): void;
        nativeSerializerWithSharedRefs(): ModelSerializer;
        setLinks(refs: IModelSerializerRef): void;
        deserializeProperty(modelPropertyInfo: DevExpress.Analytics.Utils.ISerializationInfo, model: any): any;
        deserializeDefaultValue(modelPropertyInfo: DevExpress.Analytics.Utils.ISerializationInfo): any;
        deserializePropertyValue(modelPropertyInfo: DevExpress.Analytics.Utils.ISerializationInfo, modelValue: any, strict?: boolean): any;
        setProperty(model: object, propertyName: string, newVal: any): any;
        setLinkProperty(viewModel: any, propertyName: string, newVal: any): any;
        getLinkProperty(viewModel: any, propertyName: string): any;
        setReferencedProperty(viewModel: DevExpress.Analytics.Utils.ISerializableModel, model: any, refValue: string): void;
        generateProperty(model: IModel, propertyName: string, value: unknown): void;
        generateArrayProperty(model: IModel, propertyName: string, value: unknown[]): void;
        private materializeDeclaredProperty;
        deserialize(viewModel: DevExpress.Analytics.Utils.ISerializableModel, model: any, serializationsInfo?: DevExpress.Analytics.Utils.ISerializationInfoArray): void;
        serialize(viewModel: DevExpress.Analytics.Utils.ISerializableModel, serializationsInfo?: DevExpress.Analytics.Utils.ISerializationInfoArray, refs?: IModelSerializerRef | null): any;
        private _isSerializableValue;
        private _reportSubscribableValue;
        protected serializeProperty(modelPropertyInfo: DevExpress.Analytics.Utils.ISerializationInfo, viewModel: DevExpress.Analytics.Utils.ISerializableModel, serializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray, refs: IModelSerializerRef, result: any): void;
        private _serialize;
    }
    export interface IValueAccessor<T> {
        getValue: () => T;
        setValue?: (newValue: T) => void;
        setValueChangedEvent?: (callback: (newValue: T) => void) => () => void;
    }
    export function isValueAccessor<T>(value: unknown): value is IValueAccessor<T>;
    export type MaybeAccessor<T> = T | IValueAccessor<T>;
    export function readAccessor<T>(source: MaybeAccessor<T>): T;
    export function toAccessor<T>(source: MaybeAccessor<T>): IValueAccessor<T>;
    export function accessorSource<T>(source: MaybeAccessor<T>): IValueAccessor<T> | undefined;
    export function ensureAccessor<T>(source: MaybeAccessor<T>): IValueAccessor<T>;
    export function coalesced(callback: () => void): () => void;
    export function createOwnValueAccessor<T>(value: T, options?: {
        deferred?: boolean;
    }): IValueAccessor<T>;
    export function createValueAccessor<T, K extends keyof T & string>(model: T, propertyName: K): IValueAccessor<T[K]>;
    export interface INotifiableValueAccessor<T> extends IValueAccessor<T> {
        notify(): void;
    }
    export function createNotifiableValueAccessor<T extends IModel, K extends keyof T & string>(model: T, propertyName: K): INotifiableValueAccessor<T[K]>;
    export function subscribableProperty<T, K extends keyof T & string>(model: T, properties: Array<K> | "*"): SubscribableProperty<T>;
    export class BaseRenderingEngine {
        cleanNode(child: Element): void;
        addDisposeCallback(element: Node, disposeCallback: () => void): void;
        removeDisposeCallback(element: Node, disposeCallback: () => void): void;
        dataFor<T = unknown>(element: Element): T;
        applyBindings(value: unknown, element: Element): void;
        hasBindings(element: Element): boolean;
        applyBindingsToDescendants(value: unknown, element: Element): void;
        renderTemplate(templateName: string, context: unknown, element: Element): void;
        contextFor(element: Element): unknown;
    }
    export const nativeModelSerializer: (options?: IModelSerializerOptions) => IModelSerializer;
    export function resolveNativeSerializer(serializer?: IModelSerializer): IModelSerializer;
    export let currentModelSerializer: (options?: IModelSerializerOptions) => IModelSerializer;
    export let currentRenderingEngine: BaseRenderingEngine;
    export function setCurrentRenderingEngine(engine: BaseRenderingEngine): void;
    export function setCurrentModelSerializer(serializerCallback: typeof currentModelSerializer): void;
    export class DerivedCacheDiagnostics {
        static validateCache: boolean;
        static checkCache(model: IModel, propertyName: string, stored: unknown, read: () => unknown): void;
        static checkSourceHolder(source: SubscribableProperty): void;
        private static describeHolder;
        private static sameAnswer;
        private static isPlainData;
        private static describe;
    }
    type DerivedFollow = (callback: () => void) => () => void;
    export type DerivedNotifier = (() => void) & {
        markDirty: () => void;
    };
    export type DerivedSource = DevExpress.Analytics.Internal.IGlobalSubscribableValue<unknown> | IValueAccessor<unknown> | SubscribableProperty | DerivedFollow | undefined;
    export function subscribableSource(source: unknown): DevExpress.Analytics.Internal.IGlobalSubscribableValue<unknown> | undefined;
    export function createDerivedAccessor<T>(read: () => T, sources: () => DerivedSource[], write?: (value: T) => void, options?: {
        deferred?: boolean;
    }): IValueAccessor<T>;
    export type ChangeSignal = DerivedFollow;
    export function createChangeSignal(sources: () => DerivedSource[], options?: {
        deferred?: boolean;
    }): ChangeSignal;
    export function createManualChangeSignal(): ChangeSignal & {
        notify: () => void;
    };
    export function createStoredDerivedAccessor<T>(read: () => T, sources: () => DerivedSource[], options?: {
        deferred?: boolean;
    }): IValueAccessor<T> & {
        dispose: () => void;
    };
    export function sameContent(left: unknown, right: unknown): boolean;
    export function nestedValueAccessor<T, K extends keyof T & string, N extends keyof T[K] & string>(owner: T, outer: K, inner: N): IValueAccessor<T[K][N]>;
    export function stableRead<T>(read: () => T, equal?: (left: T, right: T) => boolean): () => T;
    export function followSources(sources: () => DerivedSource[], callback: () => void, callNow?: boolean, options?: {
        deferred?: boolean;
    }): () => void;
    export function derivedSource(value: unknown): DerivedSource;
    export function debounced(callback: () => void, timeout: number): () => void;
    export {};
    export interface IMutableOptions<T = unknown> {
        rateLimit?: {
            timeout?: number;
            method?: string;
        };
        deferred?: boolean;
        notify?: "always" | never;
        coerce?: (value: T) => T;
    }
    export abstract class BaseModel extends Disposable implements ISerializableModel, IModel {
        private __mutableArrays;
        private __derivedFollows;
        assignProperty<K extends keyof this = keyof this>(propertyName: K, value: this[K], options?: IMutableOptions<this[K]>): void;
        assignArrayProperty<K extends keyof this = keyof this>(propertyName: K, value: this[K], options?: IMutableOptions<this[K]>): void;
        assignDerivedProperty<K extends keyof this = keyof this>(propertyName: K, read: () => this[K], sources: () => DerivedSource[], write?: (value: this[K]) => void, options?: IDerivedPropertyOptions): void;
        assignDerivedProperty<K extends keyof this = keyof this>(propertyName: K, valueAccessor: IValueAccessor<this[K]>): void;
        protected disposeDerivedProperty<K extends keyof this = keyof this>(propertyName: K): void;
        private tryClearProperty;
        notifyProperty<K extends keyof this = keyof this>(propertyName: K): void;
        hasMutableArray<K extends keyof this = keyof this>(propertyName: K): boolean;
        deserialize(model: object, serializer: IModelSerializer): void;
        dispose(): void;
        constructor();
        events: DevExpress.Analytics.Utils.EventPropertyManager<this, unknown>;
        _model?: any;
        __decorators?: Array<(model: this) => void>;
        abstract onPropertyChanged(args: PropertyChangedEventArgs<BaseModel>): void;
    }
    export function mutable<T = unknown>(defaultVal?: (() => T) | T, options?: IMutableOptions<T>): (target: BaseModel, propertyKey: string) => any;
    export function mutableArray<T = unknown>(defaultVal?: () => T[], options?: IMutableOptions<T[]>): (target: BaseModel, propertyKey: string) => any;
    export class BaseEmptyModel extends BaseModel {
        onPropertyChanged(args: PropertyChangedEventArgs<BaseEmptyModel>): void;
    }
    export class BaseRenderingModel<TViewModel extends IViewModel> extends BaseModel implements IRenderingModel, ISerializableModel {
        deferredUpdateViewModel(): boolean;
        rendersViewModel(): boolean;
        private __viewModel;
        getViewModel(): TViewModel;
        onPropertyChanged(args: PropertyChangedEventArgs<BaseRenderingModel<TViewModel>>): void;
        initializeViewModel(): void;
        updateViewModel(args: PropertyChangedEventArgs<BaseRenderingModel<TViewModel>>): void;
        isViewModelReady(): boolean;
        protected resetViewModel(): void;
        createViewModel(): TViewModel;
    }
    export type EngineType = "multiplatform" | "native";
    export interface IPropertyDeserializationEngine {
        generateProperty: (model: IModel, propertyName: string, value: unknown, options?: IMutableOptions) => void;
        generateArrayProperty: (model: IModel, propertyName: string, value: Array<unknown>) => void;
    }
    export function inFlight(): boolean;
    export function notifyPropertyChanged(model: IModel, args: PropertyChangedEventArgs | ArrayPropertyChangedEventArgs): void;
    export interface IDerivedPropertyOptions {
        undoRecorded?: boolean;
        notify?: "always";
        cached?: boolean;
        lazy?: boolean;
        deferred?: boolean;
    }
    export const derivedPropertiesKey = "__derivedProperties";
    export function isDerivedProperty(model: IModel, propertyName: string): boolean;
    export function isUndoRecordedProperty(model: IModel, propertyName: string): boolean;
    export interface IArrayMutation {
        operation: "push" | "splice" | "pop";
        added: {
            item: unknown;
            index: number;
        }[];
        removed: {
            item: unknown;
            index: number;
        }[];
        newValue: unknown[];
    }
    type ArrayMutationListener = (mutation: IArrayMutation) => void;
    export function followArrayMutations(array: unknown[], listener: ArrayMutationListener): () => void;
    export const arrayModificationMapper: {
        push: (array: unknown[], callback: ArrayMutationListener) => () => void;
        splice: (array: unknown[], callback: ArrayMutationListener) => () => void;
        pop: (array: unknown[], callback: ArrayMutationListener) => () => void;
    };
    export const weakGlobalSubscribers: {
        enabled: boolean;
    };
    export function followSubscriber<TArgs, TRelease extends (() => void) | undefined>(listener: (args: TArgs) => void, follow: (subscriber: (args: TArgs) => void) => TRelease): TRelease;
    export function notifyArrayChanged(model: IModel, propertyName: string, added?: Array<{
        item: unknown;
        index: number;
    }>, removed?: Array<{
        item: unknown;
        index: number;
    }>): void;
    export class PropertyDeserializationEngine implements IPropertyDeserializationEngine {
        _defineProperty(model: IModel, propertyName: string, createCurrentValue: () => unknown, onValueChanged?: (newVal: any) => void, options?: IMutableOptions): void;
        generateArrayProperty(model: IModel, propertyName: string, value: Array<unknown>, options?: IMutableOptions): void;
        generateProperty(model: IModel, propertyName: string, value: unknown, options?: IMutableOptions): void;
        defineDerivedProperty<T extends IModel>(model: T, propertyName: string, read: () => any, write: (value: any) => void, options?: IDerivedPropertyOptions): DerivedNotifier;
    }
    export const defaultPropertyDeserializatonEngine: PropertyDeserializationEngine;
    export {};
    export const ViewModelChangedEvent = "viewModelChanged";
    type ViewModelChangedEventArgs = {
        propertyName: string | number;
        oldValue: any;
        newValue: any;
    };
    type ViewModelEvents = {
        "viewModelChanged": ViewModelChangedEventArgs;
    };
    export type EventManagerHolder<T> = T & {
        _viewModelEvents: DevExpress.Analytics.Utils.EventManager<T, ViewModelEvents>;
    };
    export type ViewModelGenerator<T> = {
        createDefaultModel(model: IModel): ViewModelGenerator<T>;
        generateProperty<K extends keyof T>(propertyName: K, value?: T[K], suppressViewModelNotification?: boolean): ViewModelGenerator<T>;
        configureProperty<K extends keyof T>(propertyName: K, configure: (property: T[K]) => void): ViewModelGenerator<T>;
        getViewModel(): T;
    };
    export type ValueStorageFactory = (initialValue: any) => {
        getValue: () => any;
        setValue: (value: any) => void;
        explicitNotifySubscribers: () => void;
    };
    export class ViewModel extends DisposableViewModel implements IViewModel {
        private _model;
        constructor(_model: any);
        getModel(): any;
    }
    export const viewModelGeneratorSettings: {
        customValueStorageFactory: ValueStorageFactory;
        ensureChangesImmutable: boolean;
        addTestFlag: boolean;
    };
    export const createViewModelGenerator: <T>(_viewModel?: Partial<T>) => ViewModelGenerator<T>;
    export function followViewModelProperty<T, K extends keyof T & string>(viewModel: T, propertyName: K | "*"): ((callback: () => void) => () => void) | undefined;
    export {};
    interface IModelGraphWalk {
        children: (model: IModel) => string[];
        descendsIntoModels?: boolean;
        announces?: (args: PropertyChangedEventArgs) => boolean;
        deferred?: boolean;
    }
    export function followModelGraph(root: unknown, onChanged: () => void, walk?: IModelGraphWalk): () => void;
    export {};
    export function deserializeArray<T>(model: any, creator: (item: any) => any): T[];
    export type TemplateEngineTypes = {
        "dx-right-panel-lightweight": DevExpress.Analytics.Utils.ITabPanelViewModel;
        "dxrd-right-panel-template-base": DevExpress.Analytics.Utils.ITabPanelViewModel;
        "dxrd-toolbar-tmplt": DevExpress.Analytics.Utils.IActionViewModel[];
        "dxrd-zoom-select-template": DevExpress.Analytics.Utils.ISelectBoxActionViewModel;
        "dx-propertieseditor": DevExpress.Analytics.Widgets.IObjectPropertiesViewModel;
        "dx-boolean": DevExpress.Analytics.Widgets.IEditorViewModel;
        "dx-boolean-select": DevExpress.Analytics.Widgets.IEditorViewModel;
        "dx-numeric": DevExpress.Analytics.Widgets.IEditorViewModel;
        "dx-combobox": DevExpress.Analytics.Widgets.IEditorViewModel;
        "dx-text": DevExpress.Analytics.Widgets.IEditorViewModel;
        "dx-commonCollection": DevExpress.Analytics.Widgets.IEditorViewModel;
        "dx-emptyHeader": undefined;
        "dx-objectEditorContent": DevExpress.Analytics.Widgets.IPropertyGridEditorViewModel;
        "dxrd-field": DevExpress.Analytics.Widgets.IFieldListEditorViewModel;
        "dx-number-editor": DevExpress.Analytics.Widgets.IEditorViewModel;
        "dx-collectioneditor": DevExpress.Analytics.Widgets.Internal.ICollectionEditorViewModel;
        "dxrd-commonCollectionItem": DevExpress.Analytics.Widgets.Internal.ICollectionItemWrapperViewModel;
        "dx-commonCollectionItem": DevExpress.Analytics.Widgets.Internal.ICollectionItemWrapperViewModel;
        "dxqb-collectioneditor-template": DevExpress.Analytics.Widgets.Internal.ICollectionItemWrapperViewModel;
        "dx-jsonwizard-parametercollection": DevExpress.Analytics.Widgets.Internal.ICollectionItemWrapperViewModel;
        "dxrd-colorpicker": DevExpress.Analytics.Widgets.IColorPickerEditorViewModel;
    };
    type SinglePropertyChangedEvents<T = any> = { [key: string]: string };
}
declare module DevExpress.Analytics.Utils {
    import PropertyChangedEvents = DevExpress.Analytics.Serializer.Native.PropertyChangedEvents;
    import IModelSerializerOptionsNative = DevExpress.Analytics.Serializer.Native.IModelSerializerOptions;
    import IModelSerializerNative = DevExpress.Analytics.Serializer.Native.IModelSerializer;
    import IModelSerializerRefNative = DevExpress.Analytics.Serializer.Native.IModelSerializerRef;
    export import ModelSerializer = DevExpress.Analytics.Serializer.Native.ModelSerializer;
    import BaseRenderingModel = DevExpress.Analytics.Serializer.Native.BaseRenderingModel;
    import IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel;
    import PropertyChangedEventArgs = DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs;
    import ChangeSignal = DevExpress.Analytics.Serializer.Native.ChangeSignal;
    import CustomItemCreatingInfo = DevExpress.ui.dxSelectBox.CustomItemCreatingInfo;
    import SimplifiedSearchMode = DevExpress.common.SimplifiedSearchMode;
    import ActionListsBase = DevExpress.Analytics.Internal.ActionListsBase;
    import DxPromise = DevExpress.Analytics.Internal.DxPromise;
    import ElementModel = DevExpress.Analytics.Elements.ElementModel;
    import IElementMetadata = DevExpress.Analytics.Elements.IElementMetadata;
    import IElementModel = DevExpress.Analytics.Elements.IElementModel;
    import AccessibilityKeyboardHelperBase = DevExpress.Analytics.Internal.AccessibilityKeyboardHelperBase;
    import ArrayPropertyChangedEventArgs = DevExpress.Analytics.Serializer.Native.ArrayPropertyChangedEventArgs;
    import RightPanelKeyboardHelperNative = DevExpress.Analytics.Internal.RightPanelKeyboardHelperNative;
    import IResizableOptions = DevExpress.Analytics.Internal.IResizableOptions;
    import IAjaxSetup = DevExpress.Analytics.Internal.IAjaxSetup;
    import IFetchSetup = DevExpress.Analytics.Internal.IFetchSetup;
    import IRequestManager = DevExpress.Analytics.Internal.IRequestManager;
    import IRequestManagerSettings = DevExpress.Analytics.Internal.IRequestManagerSettings;
    import BaseEmptyModel = DevExpress.Analytics.Serializer.Native.BaseEmptyModel;
    import IModel = DevExpress.Analytics.Serializer.Native.IModel;
    import IValueAccessor = DevExpress.Analytics.Serializer.Native.IValueAccessor;
    import Editor = DevExpress.Analytics.Widgets.Editor;
    import IObjectPropertyOptions = DevExpress.Analytics.Widgets.IObjectPropertyOptions;
    import dxValidatorOptions = DevExpress.ui.dxValidator.Properties;
    import DxDataSourceLike = DevExpress.Analytics.Internal.DxDataSourceLike;
    import IObjectPropertiesViewModel = DevExpress.Analytics.Widgets.IObjectPropertiesViewModel;
    import ObjectProperties = DevExpress.Analytics.Widgets.ObjectProperties;
    import EngineType = DevExpress.Analytics.Serializer.Native.EngineType;
    import DesignerRootModel = DevExpress.Analytics.Internal.DesignerRootModel;
    export class EventManager<Sender, EventType> extends Disposable {
        dispose(): void;
        private _handlers;
        private register;
        call<K extends keyof EventType>(type: K, args?: EventType[K]): void;
        addHandler<K extends keyof EventType>(type: K, listener: (this: Sender, ev: EventType[K]) => any): void;
        removeHandler<K extends keyof EventType>(type: K, listener: (this: Sender, ev: EventType[K]) => any): void;
        on<K extends keyof EventType>(type: K, listener: (this: Sender, ev: EventType[K]) => any): () => void;
    }
    export class EventPropertyManager<Sender, TEvents = unknown> extends EventManager<Sender, DevExpress.Analytics.Serializer.Native.PropertyChangedEvents & TEvents> {
        call<K extends keyof (DevExpress.Analytics.Serializer.Native.PropertyChangedEvents & TEvents)>(type: K, _args?: (DevExpress.Analytics.Serializer.Native.PropertyChangedEvents & TEvents)[K]): void;
    }
    export function isDateType(type: string): boolean;
    export function _convertLocalDateToUTC(localDate: Date): Date;
    export function serializeDate(date: Date, delimiter?: string, type?: string): string;
    export function serializeParameterDate(date: Date, type: string): string;
    export function serializeParameterDateUTC(date: Date, type: string): string | Date;
    export function parseTime(time: string | Date): Date;
    export function deserializeDate(dateTime: string): Date;
    export interface IModelSerializer extends IModelSerializerNative {
    }
    export interface IModelSerializerRef extends IModelSerializerRefNative {
    }
    export interface IModelSerializerOptions extends IModelSerializerOptionsNative {
    }
    export function addCultureInfo(json: {
        messages: any;
    }): void;
    export function getLocalization(text: string, id?: string, _removeWinSymblols?: boolean): string;
    export function _stringEndsWith(value: string, searchString: string): boolean;
    export function updateLocalization(object: {
        [key: string]: string;
    }): void;
    export interface IToolboxItemInfo {
        "@ControlType": string;
        index: number;
        canDrop?: any;
        group?: string;
        displayName?: string;
    }
    export interface IToolboxItemViewModel extends IViewModel {
        info: IToolboxItemInfo;
        displayName: string;
        imageClassName: string;
        imageTemplateName: string;
        disabled: boolean;
    }
    export class ToolboxItem extends BaseRenderingModel<IToolboxItemViewModel> {
        deferredUpdateViewModel(): boolean;
        constructor(info: IToolboxItemInfo);
        disabled: boolean;
        info: IToolboxItemInfo;
        get type(): string;
        get imageClassName(): string;
        get imageTemplateName(): string;
        get index(): number;
        get displayName(): string;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ToolboxItem>): void;
        createViewModel(): IToolboxItemViewModel;
    }
    export interface IPathRequest {
        fullPath: string;
        path: string;
        ref?: string;
        id?: string;
        dataSource?: any;
        state?: any;
        pathParts?: string[];
    }
    export class PathRequest implements IPathRequest {
        pathParts: string[];
        constructor(fullPath: string, pathParts?: string[]);
        fullPath: string;
        ref: string;
        id: string;
        path: string;
    }
    export function _getPathPartsFromRequest(request: IPathRequest): string[];
    interface IKeyLabels {
        display: string;
        aria: string;
        spoken: string;
    }
    export type HotKeyLabelKind = keyof IKeyLabels;
    export function isMacOs(): boolean;
    export function getHotKeyDisplayParts(hotKey: IHotKey | IHotKey[]): string[][];
    export function getHotKeyDisplayText(hotKey: IHotKey | IHotKey[]): string;
    export function getHotKeySpokenText(hotKey: IHotKey | IHotKey[]): string;
    export function getAriaKeyShortcuts(hotKey: IHotKey | IHotKey[]): string;
    export function getHotKeyTitle(text: string, hotKey: IHotKey | IHotKey[]): string;
    export function matchesHotKey(hotKey: IHotKey | IHotKey[], e: KeyboardEvent): boolean;
    export {};
    export interface IEnumValue {
        displayName: string;
        name: string;
        value: any;
    }
    export interface IDataMemberInfo {
        name: string;
        displayName: string;
        actionsTemplate?: string;
        contenttemplate?: string;
        data?: any;
        isList?: boolean;
        specifics?: string;
        isSelected?: boolean;
        dataType?: string;
        templateName?: string;
        innerActions?: any;
        relationPath?: string[];
        noDragable?: any;
        dragData?: any;
        icon?: string;
        items?: IDataMemberInfo[];
        isListType?: boolean;
        isSupportQueries?: boolean;
        cssRule?: {
            [key: string]: boolean;
        };
        enumValues?: IEnumValue[] | null;
        enumRegisteredType?: string | null;
    }
    export interface IComponent {
        name: string;
    }
    export interface IItemsProvider {
        getItems: (path: IPathRequest) => DevExpress.Analytics.Internal.DxPromise<IDataMemberInfo[]>;
        itemsChanged?: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        changedPath?: () => string;
        getItemByPath?: (path: IPathRequest) => DevExpress.Analytics.Internal.DxPromise<IDataMemberInfo>;
        getValues?: (path: IPathRequest) => DevExpress.Analytics.Internal.DxPromise<any[]>;
    }
    export interface IHotKey {
        ctrlKey?: boolean;
        altKey?: boolean;
        shiftKey?: boolean;
        keyCode?: number;
        key?: string;
    }
    export interface IActionViewModel extends IViewModel {
        ref?: string;
        displayText?: string;
        title?: string;
        text?: string;
        isContextMenuAction?: boolean;
        clickAction?: (model?: unknown) => void;
        disabled?: boolean;
        hasSeparator?: boolean;
        visible?: boolean;
        selected?: boolean;
        templateName?: string;
        click: (e: any) => void;
        actionClass: string;
        imageClassName?: string;
        imageTemplateName?: string;
        block: {
            attr: {
                "aria-label": string;
                "aria-disabled": "true" | "false";
                "aria-pressed"?: "true" | "false";
                "aria-keyshortcuts"?: string;
            };
        };
        image: {
            templateName: string;
            class: string;
        };
    }
    export interface ISelectBoxActionViewModel extends IActionViewModel {
        getPopupContainer: (element: HTMLElement) => HTMLElement;
        widget: {
            value: any;
            onValueChanged: (newVal: any) => void;
            dataSource: any;
            opened?: boolean;
            displayExpr?: (val: number) => string;
            onCustomItemCreating?: (e: DevExpress.ui.dxSelectBox.CustomItemCreatingInfo) => void;
            onFocusOut?: (val: any) => void;
            onKeyUp?: (val: any) => void;
            itemTemplate?: any;
            placeholder?: string;
            searchMode?: DevExpress.common.SimplifiedSearchMode;
            width?: string;
            searchEnabled?: boolean;
            searchTimeout?: number;
            inputAttr: {
                "aria-label": string;
                dir?: "ltr" | "rtl" | "auto";
            };
            dropDownOptions?: {
                wrapperAttr?: {
                    class?: string;
                    "aria-label": string;
                };
            };
        };
    }
    export interface IContentActionViewModel extends IActionViewModel {
        contentData: any;
    }
    export interface IAction {
        id?: string;
        text?: string;
        textId?: string;
        container?: string;
        clickAction?: (model?: any) => void;
        hotKey?: IHotKey | IHotKey[];
        hasSeparator?: boolean;
        isContextMenuAction?: boolean;
        templateName?: string;
        contentData?: any;
        position?: number;
        displayExpr?: (val: any) => string;
        onCustomItemCreating?: (e: DevExpress.ui.dxSelectBox.CustomItemCreatingInfo) => void;
        group?: () => string;
        displayText?: () => string;
        getAccessibilityActivationMessage?: () => string;
        imageTemplateName?: string;
        imageClassName?: string;
        disabled?: boolean | (() => boolean);
        visible?: boolean | (() => boolean);
        selected?: boolean;
        zoom?: number;
        zoomStep?: number;
        zoomLevels?: number[];
        getViewModel?: (parent: DevExpress.Analytics.Internal.ActionListsBase, index: number) => IActionViewModel;
    }
    export interface IActionGroup {
        groupName: string;
        actions: IAction;
    }
    export class ControlsFactory<T extends string = string> {
        getControlInfo(controlType: T): DevExpress.Analytics.Elements.IElementMetadata;
        getControlType(model: any): string;
        createControl(model: any, parent: DevExpress.Analytics.Elements.ElementModel, serializer?: IModelSerializer): DevExpress.Analytics.Elements.IElementModel;
        controlsMap: {
            [key in T | string]?: DevExpress.Analytics.Elements.IElementMetadata;
        };
        registerControl(typeName: T, metadata: DevExpress.Analytics.Elements.IElementMetadata): void;
        _getPropertyInfoByDisplayName(info: ISerializationInfoArray, path: string[], position: number): ISerializationInfo;
        _getPropertyInfoByName(info: ISerializationInfoArray, path: string[], position: number): ISerializationInfo;
        _getPropertyInfo(info: ISerializationInfoArray, path: string[], position: number): ISerializationInfo;
        getPropertyInfo(controlType: T, path: any): ISerializationInfo;
    }
    export interface IDisplayExpressionConverter {
        toDisplayExpression(path: string, expression: string): DevExpress.Analytics.Internal.DxPromise<string>;
        toRealExpression(path: string, expression: string): DevExpress.Analytics.Internal.DxPromise<string>;
    }
    export interface IDisplayNameProvider {
        getDisplayNameByPath: (path: string, dataMember: string) => DevExpress.Analytics.Internal.DxPromise<string>;
        getRealName: (path: string, displayDataMember: string) => DevExpress.Analytics.Internal.DxPromise<string>;
        getDisplayName?: (dataSource: object, dataMember: string, dataMemberOffset?: string, includeDataSourceName?: boolean) => DevExpress.Analytics.Internal.DxPromise<string>;
    }
    export interface ITabInfoOptions {
        text: string;
        template: string;
        model: any;
        keyboardHelper?: DevExpress.Analytics.Internal.AccessibilityKeyboardHelperBase;
        localizationId?: string;
        imageClassName?: string;
        imageTemplateName?: string;
        visible?: boolean;
        disabled?: boolean;
    }
    export interface ITabPanelItemViewModel<T = any> extends IViewModel {
        css: {
            class: string;
        };
        image: {
            class: string;
            templateName: string;
        };
        text: string;
        title: string;
        ariaKeyShortcuts: string;
        model: T;
        template: string;
        active: boolean;
        collapsed: boolean;
        disabled: boolean;
        visible: boolean;
        click: (e: any) => void;
        keyboardHelper: DevExpress.Analytics.Internal.AccessibilityKeyboardHelperBase;
    }
    export class TabInfo<T = any> extends BaseRenderingModel<ITabPanelItemViewModel<T>> {
        private _text;
        private _localizationId;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs | DevExpress.Analytics.Serializer.Native.ArrayPropertyChangedEventArgs): void;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs | DevExpress.Analytics.Serializer.Native.ArrayPropertyChangedEventArgs): void;
        createViewModel(): ITabPanelItemViewModel<T>;
        constructor(options: ITabInfoOptions);
        focus(): void;
        imageClassName: string;
        imageTemplateName: string;
        name: string;
        active: boolean;
        visible: boolean;
        disabled: boolean;
        template: string;
        model: any;
        keyboardHelper: DevExpress.Analytics.Internal.AccessibilityKeyboardHelperBase;
        get text(): string;
        getTitle(): string;
        hotKey: IHotKey | IHotKey[];
        collapsed: boolean;
    }
    export interface ITabPanelOptions {
        tabs: TabInfo[];
        autoSelectTab?: boolean;
        rtl?: boolean;
        width?: number;
    }
    export interface ITabPanelViewModel extends IViewModel {
        tabs: Array<ITabPanelItemViewModel>;
        width: number;
        class: string;
        keyboardHelper: any;
        getResizableOptions: ($element: Element, panelOffset: number, minWidth: number) => any;
        tabsElement: {
            class: string;
        };
        contentElement: {
            width: number;
            class: string;
        };
    }
    export class TabPanel extends BaseRenderingModel<ITabPanelViewModel> {
        private mapToTabsCollection;
        createViewModel(): ITabPanelViewModel;
        static Position: {
            Left: string;
            Right: string;
        };
        dispose(): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs | DevExpress.Analytics.Serializer.Native.ArrayPropertyChangedEventArgs): void;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs | DevExpress.Analytics.Serializer.Native.ArrayPropertyChangedEventArgs): void;
        private _onDisabledChanged;
        private _onVisibilityChanged;
        private _subscribeTab;
        constructor(options: ITabPanelOptions);
        getTabByName(tabName: string): TabInfo;
        removeTabs(): void;
        addTab(tab: TabInfo): void;
        private _resizableOptions;
        private _autoSelectTab;
        getResizableOptions: ($element: Element, panelOffset: number, minWidth: number) => DevExpress.Analytics.Internal.IResizableOptions;
        tabs: TabInfo[];
        toggleTabVisibility: (e: any, forceExpand: boolean) => void;
        selectTab: (e: any) => void;
        isEmpty: boolean;
        collapsed: boolean;
        _width: number;
        width: number;
        zoomFactor: number;
        headerWidth: number;
        position: string;
        toggleCollapsedImage: {
            class: string;
            template: string;
        };
        toggleCollapsedText: string;
        cssClasses: (extendedClass?: string) => string;
        keyboardHelper: DevExpress.Analytics.Internal.RightPanelKeyboardHelperNative;
    }
    export enum RequestContentType {
        Json = "application/json",
        FormUrlEncoded = "application/x-www-form-urlencoded"
    }
    export let _requestContentType: string;
    interface IRequestManagerSetup {
        ajaxSetup?: DevExpress.Analytics.Internal.IAjaxSetup;
        fetchSetup?: DevExpress.Analytics.Internal.IFetchSetup;
    }
    export function encodeURIExtended(str: string): string;
    export const PrepareRequestArgs: (args: any, encode?: boolean, stringify?: boolean) => string;
    export const GetRequestBody: (data: any) => {};
    export const requestManager: {
        getInstance: (requestManagerSetup?: IRequestManagerSetup) => DevExpress.Analytics.Internal.IRequestManager<JQueryAjaxSettings | IRequestManagerSettings>;
        _initialize: (requestManagerSetup?: IRequestManagerSetup) => void;
        _setRequestHeader: (settings: JQueryAjaxSettings | DevExpress.Analytics.Internal.IRequestManagerSettings) => void;
        _setRequestContentType: (contentType: string) => void;
        initialize: (requestManagerInstance?: DevExpress.Analytics.Internal.IRequestManager<JQueryAjaxSettings | IRequestManagerSettings>) => void;
        getRequestContentType: () => RequestContentType;
    };
    export function _isFetchConfigured(): boolean;
    export {};
    export const ajaxSetup: DevExpress.Analytics.Internal.IAjaxSetup;
    export const fetchSetup: DevExpress.Analytics.Internal.IFetchSetup;
    export interface IArrayChange<T = unknown> {
        status: "added" | "deleted";
        value: T;
        index: number;
    }
    export interface IUndoTarget<T> {
        get(): T;
        set(value: T): void;
        notify(): void;
    }
    interface IModelPropertyTarget<T extends DevExpress.Analytics.Serializer.Native.IModel = DevExpress.Analytics.Serializer.Native.IModel> {
        model: T;
        propertyName: string;
    }
    export interface IUndoRecord<T = unknown> {
        target: IUndoTarget<T>;
        arrayChanges?: IArrayChange<T>[];
        propertyChanged?: {
            oldVal: any;
            val: any;
        };
    }
    export class _LatestChangeSet {
        changes: IUndoRecord<unknown[]>;
        position: number;
        static Empty(): _LatestChangeSet;
        constructor(changes: IUndoRecord<unknown[]>, position: number);
        equal(changeSet: _LatestChangeSet): boolean;
    }
    export interface IModelReady {
        isModelReady: boolean;
    }
    export class UndoEngine extends BaseEmptyModel {
        protected _ignoredProperties: string[];
        protected _getInfoMethodName?: string;
        private _alwaysSubscribeProperties;
        static _disposeUndoEngineSubscriptionsName: string;
        static tryGetUndoEngine(object: any): UndoEngine;
        private _groupObservers;
        private _groupPosition;
        private _observers;
        private _targetSubscription;
        _changeSetPosition: number;
        _lockedPosition: number | string;
        protected _inUndoRedo: boolean;
        _model: IModelReady;
        protected get _modelReady(): boolean;
        private _disposeObserver;
        private _disposeRemovedRecord;
        private _disposeObservers;
        protected properyChanged(undoRecord: IUndoRecord): void;
        private _currentEngineName;
        private visitProperties;
        private _triggerOnAdd;
        private _triggerOnDelete;
        private applyStep;
        private applyArrayChanges;
        private _disposeChilds;
        protected _createDisposeFunction(val: any, info?: any): any;
        _callDisposeFunction(val: any): void;
        protected _cleanSubscribtions(subscribtionArray: any): void;
        protected _resolveStorageName(target: object, propertyName: string): string;
        protected _isDerivedProperty(target: object, propertyName: string): boolean;
        protected _readPropertyValue(target: object, propertyName: string): unknown;
        protected _subscribeVisitedProperty(target: object, propertyName: string, subscribeChilds: boolean, info?: any): unknown[];
        protected validatePropertyName(target: object, propertyName: string): string;
        private subscribeAccessor;
        subscribeModelProperty<T extends DevExpress.Analytics.Serializer.Native.IModel, K extends (keyof T) & string>(model: T, propertyName: K, subscribeChilds: boolean, info?: ISerializationInfoArray): {
            dispose: () => void;
        };
        protected static _toArrayChanges<T>(args: DevExpress.Analytics.Serializer.Native.ArrayPropertyChangedEventArgs<T>): IArrayChange<T>[];
        subscribe(target: any, info?: any): any[];
        getCurrentChangeSet(): _LatestChangeSet;
        constructor(emptyTarget: Record<string, never>);
        constructor(target: object | IModelPropertyTarget | DevExpress.Analytics.Serializer.Native.IValueAccessor<IModel>, ignoredProperties: string[] | undefined, getInfoMethodName: string, alwaysSubscribeProperties?: string[]);
        redoEnabled: boolean;
        undoEnabled: boolean;
        dispose(): void;
        removeTargetSubscription(): void;
        undoAll(): void;
        reset(): void;
        clearHistory(): void;
        undo(removeNode?: boolean): void;
        redo(): void;
        _hasSessionChanges(): boolean;
        isIngroup: number;
        isDirty: boolean;
        start(): void;
        end(): void;
    }
    export {};
    export interface IEditorInfo {
        header?: string;
        content?: string;
        custom?: string;
        editorType?: new (info: ISerializationInfo, options: DevExpress.Analytics.Widgets.IObjectPropertyOptions) => DevExpress.Analytics.Widgets.Editor;
        extendedOptions?: any;
        type?: string;
    }
    export interface ISerializationInfo {
        propertyName: string;
        modelName?: string;
        defaultVal?: any;
        type?: ISerializableModelConstructor;
        info?: ISerializationInfoArray;
        from?: (val: any, serializer?: IModelSerializer) => any;
        toJsonObject?: any;
        array?: boolean;
        link?: boolean;
        editor?: IEditorInfo;
        displayName?: string;
        values?: Record<string, string> | (() => Record<string, string>);
        valuesArray?: Array<IDisplayedValue>;
        initialize?: (viewModel: any, serilizer?: IModelSerializer) => void;
        validationRules?: DevExpress.ui.dxValidator.Properties["validationRules"];
        validatorOptions?: DevExpress.ui.dxValidator.Properties;
        editorOptions?: any;
        localizationId?: string;
        descriptionLocalizationId?: string;
        visible?: boolean;
        disabled?: boolean;
        valueStore?: DevExpress.Analytics.Internal.DxDataSourceLike;
        addHandler?: () => any;
        alwaysSerialize?: boolean;
        template?: string;
        beforeSerialize?: (value: any) => any;
        isRequired?: boolean;
        localizable?: boolean;
        asRef?: boolean;
    }
    export interface ILocalizableValue {
        displayValue: string;
        localizationId?: string;
    }
    export interface IDisplayedValue extends ILocalizableValue {
        value: any;
    }
    export interface ISerializationInfoArray extends Array<ISerializationInfo> {
    }
    export interface ISerializableModel {
        _model?: any;
        getInfo?: () => ISerializationInfoArray;
        shouldSerialize?: (propertyName: string, viewModel: any) => boolean;
    }
    export interface ISerializableModelConstructor extends ISerializableModel {
        new (model?: any, serializer?: IModelSerializer, info?: ISerializationInfoArray): any;
    }
    export type DisposeFunctionType = () => void;
    export type DisposableType = IDisposable;
    export interface IDisposable {
        dispose: () => void;
        _disposables?: Array<DisposableType>;
    }
    export function isDisposable(obj: any): obj is IDisposable;
    export class Disposable implements IDisposable {
        _disposables: Array<DisposableType>;
        isDisposing: boolean;
        constructor();
        disposeObservableArray(array: IDisposable[] | (() => IDisposable[])): void;
        resetObservableArray(array: unknown[] | ((array: unknown[]) => void)): void;
        private readCollection;
        disposeArray(array: IDisposable[]): void;
        addDisposable(...disposables: Array<DisposableType | DisposeFunctionType>): void;
        dispose(): void;
        _restoreAfterDispose(): void;
        removeProperties(): void;
    }
    export interface IDisposableViewModel {
        disposeViewModel?: () => void;
        disposeSubscription?: (subscription: DisposeFunctionType) => void;
        addDisposable?: (disposable: DisposeFunctionType) => void;
    }
    export class DisposableViewModel implements IDisposableViewModel {
        private _disposables;
        disposeViewModel(): void;
        disposeSubscription(subscription: DisposeFunctionType): void;
        addDisposable(disposable: DisposeFunctionType): void;
    }
    export interface ITabPanelItemWithPropertyGridViewModel extends ITabPanelItemViewModel {
        propertyGrid: DevExpress.Analytics.Widgets.IObjectPropertiesViewModel;
        propertyGridModel: any;
    }
    export interface ITabInfoWithPropertyGridOptions extends ITabInfoOptions {
        propertyGridModel: any;
        rootContext: DevExpress.Analytics.Internal.DesignerRootModel;
        engineType?: DevExpress.Analytics.Serializer.Native.EngineType;
        accessibilityMode?: string;
    }
    export class TabInfoWithPropertyGrid extends TabInfo {
        createViewModel(): ITabPanelItemViewModel<any>;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<TabInfoWithPropertyGrid>): void;
        constructor(options: ITabInfoWithPropertyGridOptions);
        propertyGridModel: any;
        propertyGrid: DevExpress.Analytics.Widgets.ObjectProperties;
    }
    export function floatFromModel(val: string): number;
    export function fromEnum(value: string): string;
    export function parseBool(val: any): boolean;
    export function colorFromString(val: string): string;
    export function saveAsInt(val: number): string;
    export function colorToInt(color: string): number;
    export function colorToString(val: string): string;
    export function registerBaseBinding(bindingName: string, optionsName?: string): void;
    export function addToBindingsCache(bindingText: string, value: ($context: any, $element: any) => any): void;
}
declare module DevExpress.Analytics.Internal {
    import IModel = DevExpress.Analytics.Serializer.Native.IModel;
    import IValueAccessor = DevExpress.Analytics.Serializer.Native.IValueAccessor;
    import ISerializationInfoArray = DevExpress.Analytics.Utils.ISerializationInfoArray;
    import DerivedSource = DevExpress.Analytics.Serializer.Native.DerivedSource;
    import Editor = DevExpress.Analytics.Widgets.Editor;
    import BaseEmptyModel = DevExpress.Analytics.Serializer.Native.BaseEmptyModel;
    import IElementMetadata = DevExpress.Analytics.Elements.IElementMetadata;
    import ToolboxItem = DevExpress.Analytics.Utils.ToolboxItem;
    import IAction = DevExpress.Analytics.Utils.IAction;
    import UndoEngine = DevExpress.Analytics.Utils.UndoEngine;
    import Disposable = DevExpress.Analytics.Utils.Disposable;
    import IDataMemberInfo = DevExpress.Analytics.Utils.IDataMemberInfo;
    import IItemsProvider = DevExpress.Analytics.Utils.IItemsProvider;
    import IActionViewModel = DevExpress.Analytics.Utils.IActionViewModel;
    import IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel;
    import IHotKey = DevExpress.Analytics.Utils.IHotKey;
    import BaseRenderingModel = DevExpress.Analytics.Serializer.Native.BaseRenderingModel;
    import PropertyChangedEventArgs = DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs;
    import INumericSize = DevExpress.Analytics.Elements.INumericSize;
    import PaddingModel = DevExpress.Analytics.Elements.PaddingModel;
    import ISize = DevExpress.Analytics.Elements.ISize;
    import IDisposable = DevExpress.Analytics.Utils.IDisposable;
    import IArea = DevExpress.Analytics.Elements.IArea;
    import ISurfaceContext = DevExpress.Analytics.Elements.ISurfaceContext;
    import IRectangleViewModel = DevExpress.Analytics.Elements.IRectangleViewModel;
    import Rectangle = DevExpress.Analytics.Elements.Rectangle;
    import SurfaceElementBase = DevExpress.Analytics.Elements.SurfaceElementBase;
    import IElementModel = DevExpress.Analytics.Elements.IElementModel;
    import Size = DevExpress.Analytics.Elements.Size;
    import ChangeSignal = DevExpress.Analytics.Serializer.Native.ChangeSignal;
    import ElementModel = DevExpress.Analytics.Elements.ElementModel;
    import TreeListItemModel = DevExpress.Analytics.Widgets.Internal.TreeListItemModel;
    import ControlsFactory = DevExpress.Analytics.Utils.ControlsFactory;
    import ValueChangedEvent = DevExpress.ui.dxTextArea.ValueChangedEvent;
    import ArrayStore = DevExpress.data.ArrayStore;
    import CustomStore = DevExpress.data.CustomStore;
    import Options = DevExpress.data.CustomStore.Options;
    import DataSource = DevExpress.data.DataSource;
    import DropDownBoxProperties = DevExpress.ui.dxDropDownBox.Properties;
    import IPoint = DevExpress.Analytics.Elements.IPoint;
    import IModelSerializer = DevExpress.Analytics.Utils.IModelSerializer;
    import MaybeAccessor = DevExpress.Analytics.Serializer.Native.MaybeAccessor;
    import TabPanel = DevExpress.Analytics.Utils.TabPanel;
    import IEditorViewModel = DevExpress.Analytics.Widgets.IEditorViewModel;
    import IObjectPropertiesViewModel = DevExpress.Analytics.Widgets.IObjectPropertiesViewModel;
    import MixedEditorType = DevExpress.Analytics.Widgets.MixedEditorType;
    import TextBoxValueChanged = DevExpress.ui.dxTextBox.ValueChangedEvent;
    import SelectBoxValueChanged = DevExpress.ui.dxSelectBox.ValueChangedEvent;
    import ObjectProperties = DevExpress.Analytics.Widgets.ObjectProperties;
    import dxTextBox = DevExpress.ui.dxTextBox;
    import DisposableType = DevExpress.Analytics.Utils.DisposableType;
    import DisposeFunctionType = DevExpress.Analytics.Utils.DisposeFunctionType;
    import TabInfo = DevExpress.Analytics.Utils.TabInfo;
    import DevExtremePromise = DevExpress.core.utils.DxPromise;
    import DxElement = DevExpress.core.DxElement;
    import IDisplayNameProvider = DevExpress.Analytics.Utils.IDisplayNameProvider;
    import IToolboxItemViewModel = DevExpress.Analytics.Utils.IToolboxItemViewModel;
    import ITabPanelViewModel = DevExpress.Analytics.Utils.ITabPanelViewModel;
    import AIExpressionGenerator = DevExpress.Analytics.Widgets.AIExpressionGenerator;
    import IModelReady = DevExpress.Analytics.Utils.IModelReady;
    import BaseRenderingEngine = DevExpress.Analytics.Serializer.Native.BaseRenderingEngine;
    import LoadPanelOptions = DevExpress.ui.dxLoadPanel.Properties;
    import dxButtonOptions = DevExpress.ui.dxButton.Properties;
    import ICollapsedViewModel = DevExpress.Analytics.Widgets.ICollapsedViewModel;
    import IEditorInfo = DevExpress.Analytics.Utils.IEditorInfo;
    import ITreeListController = DevExpress.Analytics.Widgets.Internal.ITreeListController;
    import IPathRequest = DevExpress.Analytics.Utils.IPathRequest;
    import ValidationRule = DevExpress.common.ValidationRule;
    import ISerializationInfo = DevExpress.Analytics.Utils.ISerializationInfo;
    import localization = DevExpress.localization;
    import dxButton = DevExpress.ui.dxButton;
    import Properties = DevExpress.ui.dxButton.Properties;
    import IDisplayExpressionConverter = DevExpress.Analytics.Utils.IDisplayExpressionConverter;
    import IObjectPropertyOptions = DevExpress.Analytics.Widgets.IObjectPropertyOptions;
    export function isNumeric(obj: any): boolean;
    export function isPlainObject(obj: any): boolean;
    export function isEmptyObject(obj: any): boolean;
    export function isFunction(obj: any): boolean;
    export function extend(_target: any, object1?: any, ...objectN: any[]): any;
    export function toQueryParameters(data: object): string;
    export function assignObj(obj: object, objectProps?: object): object;
    export enum DotnetTypes {
        Enum = "Enum",
        SystemChar = "System.Char",
        SystemString = "System.String",
        SystemGuid = "System.Guid",
        SystemSByte = "System.SByte",
        SystemDecimal = "System.Decimal",
        SystemInt64 = "System.Int64",
        SystemInt32 = "System.Int32",
        SystemInt16 = "System.Int16",
        SystemSingle = "System.Single",
        SystemDouble = "System.Double",
        SystemByte = "System.Byte",
        SystemUInt16 = "System.UInt16",
        SystemUInt32 = "System.UInt32",
        SystemUInt64 = "System.UInt64",
        SystemBoolean = "System.Boolean",
        SystemDateTime = "System.DateTime",
        SystemDateOnly = "System.DateOnly",
        SystemTimeOnly = "System.TimeOnly",
        SystemDateTimeOffset = "System.DateTimeOffset",
        SystemTimeSpan = "System.TimeSpan",
        SystemObject = "System.Object",
        SystemBiteArray = "System.Byte[]",
        DevExpressExpression = "DevExpress.DataAccess.Expression"
    }
    export const isBorderBox: (element: Element) => boolean;
    export const getElementBoxExtraWidth: (element: Element) => number;
    export const getElementBoxExtraHeight: (element: Element) => number;
    export const getElementWidth: (element: Element | Window) => number;
    export const getElementOuterWidth: (element: HTMLElement) => number;
    export const getElementHeight: (element: Element | Window) => number;
    export const getElementOuterHeight: (element: HTMLElement) => number;
    export const getElementOffset: (element: HTMLElement) => {
        left: number;
        top: number;
    };
    export interface IJQueryWrapper extends ArrayLike<HTMLElement> {
        has: (target: HTMLElement) => boolean;
        is: (target: HTMLElement | string) => boolean;
        hasClass: (className: string) => boolean;
        outerWidth(value: number): IJQueryWrapper;
        outerWidth(): number;
        outerHeight(value: number): IJQueryWrapper;
        outerHeight(): number;
        width(value: number | string): IJQueryWrapper;
        width(): number;
        height(value: number | string): IJQueryWrapper;
        height(): number;
        empty: () => IJQueryWrapper;
        hide: () => IJQueryWrapper;
        show: () => IJQueryWrapper;
        focus: () => IJQueryWrapper;
        find: (selector: string | IJQueryWrapper, filterVisible?: boolean) => IJQueryWrapper;
        eq: (index: number) => IJQueryWrapper;
        css(styles: {
            [key: string]: string;
        }): IJQueryWrapper;
        css(styles: string, value?: string): string;
        children: (selector?: string) => IJQueryWrapper;
        closest: (selector: string) => IJQueryWrapper;
        slideToggle: (duration: number, callback: () => void) => void;
        slideDown: (duration: number, callback: () => void) => void;
        slideUp: (duration: number, callback: () => void) => void;
        removeClass: (className: string) => IJQueryWrapper;
        addClass: (className: string) => IJQueryWrapper;
        removeAttr: (attributeName: string) => IJQueryWrapper;
        attr: (attributeName: string, value: string) => IJQueryWrapper;
        offset: () => {
            left: number;
            top: number;
        };
        position: () => {
            left: number;
            top: number;
        };
        get: (index: number) => HTMLElement;
        append: (content: string | HTMLElement | IJQueryWrapper) => IJQueryWrapper;
        prev: (selector?: string) => IJQueryWrapper;
        parent: () => IJQueryWrapper;
        parents: (selector?: string) => IJQueryWrapper;
        prepend: (topElement: HTMLElement | IJQueryWrapper) => void;
        prependTo: (parent: HTMLElement) => void;
        scrollTop: (offset?: number) => number;
        scrollLeft: (offset?: number) => number;
        remove: () => void;
        appendTo: (element: HTMLElement) => IJQueryWrapper;
        text(text: string): IJQueryWrapper;
        text(): string;
        html(markup: string): IJQueryWrapper;
        html(): string;
        first(): IJQueryWrapper;
        isInput: () => boolean;
        off: (eventName: string, handler: EventListenerOrEventListenerObject) => void;
        on: (eventName: string, handler: EventListenerOrEventListenerObject) => void;
        element: HTMLElement;
    }
    export type dxRenderer = {
        dxRenderer: true;
    };
    export function $unwrap<T = HTMLElement>(_element: Element | ArrayLike<Element> | Window | dxRenderer): T;
    export function $createFromHtml(html: string): IJQueryWrapper;
    export function $map<TValue = any, TResult = any>(target: ArrayLike<TValue> | {
        [key: string]: TValue;
    }, predicate: (element: TValue, key: string | number) => TResult): Array<TResult>;
    export function $each<TValue = any>(target: ArrayLike<TValue>, predicate: (key: number, element: TValue) => boolean | void): void;
    export function $each<TValue, TKey extends string | number>(target: Record<TKey, TValue>, predicate: (key: TKey, element: TValue) => boolean | void): void;
    export const isElementVisible: (element: HTMLElement) => boolean;
    export const findClosestElement: (element: Node, selector: string) => HTMLElement;
    export const $dx: (_element: HTMLElement | HTMLElement[] | string | Window | JQuery) => IJQueryWrapper;
    type DxDeferredState = "pending" | "resolved" | "rejected";
    export class DxDeferred<T = any> {
        _state?: DxDeferredState;
        _resultValue?: T[];
        _doneCallbacks?: Array<(...args: T[]) => void>;
        _failCallbacks?: Array<(...args: T[]) => void>;
        _alwaysCallbacks?: Array<(...args: T[]) => void>;
        private _tryUpdateState;
        _finalize?: (args: T[]) => void;
        resolve(...args: T[]): DxDeferred<T>;
        reject(...args: any[]): DxDeferred<T>;
        done(callback: (...args: T[]) => void): DxDeferred<T>;
        fail(callback: (...args: T[]) => void): DxDeferred<T>;
        then(callback: (...args: T[]) => void, failCallback?: (...args: any[]) => void): any;
        catch(callback: (...args: any[]) => void): any;
        state(): DxDeferredState;
        always(callback: (...args: T[]) => void): DxDeferred<T>;
        promise(): DxPromise<T>;
        static when<T = any>(deferreds: DxPromise<T>[] | DxDeferred<T>[] | DxPromise<T>[]): DxDeferred<T[]>;
    }
    interface DxPromiseCallback<T> {
        (value: T, ...args: T[]): void;
    }
    export interface DxPromise<T = any> extends PromiseLike<T> {
        then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): DxPromise<TResult1 | TResult2>;
        catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): DxPromise<T | TResult>;
        done?: (callback: DxPromiseCallback<T>) => DxPromise<T>;
        fail?: (callback: DxPromiseCallback<any>) => DxPromise<T>;
        always?: (callback: DxPromiseCallback<any>) => DxPromise<T>;
        state?: () => DxDeferredState;
        readonly [Symbol.toStringTag]?: string;
    }
    export function createPromiseWithResolvers<T = any>(): {
        promise: Promise<T>;
        resolve: (value: T | PromiseLike<T>) => void;
        reject: (reason: any) => void;
    };
    export function tryDelay(timeout: number, signal: AbortSignal): Promise<boolean>;
    export function delay(timeout: number, signal?: AbortSignal): Promise<void>;
    export function createDxDeferred<T = any>(): DxDeferred<T>;
    export function unwrapImmidiatePromise<T = any>(promise: DxPromise<T>): T;
    export function deferredToPromise<T = any>(deferred: {
        done?: (callback: (value: T) => void) => unknown;
        fail?: (callback: (reason: any) => void) => unknown;
    }): Promise<T>;
    export function isPromise<T>(object: T | PromiseLike<T>): object is PromiseLike<T>;
    export {};
    export function loadMessages(_messages: {
        [key: string]: string;
    }): void;
    export function getLocalization(text: string, id?: string, _removeWinSymbols?: boolean): string;
    export const removeWinSymbols = true;
    export const Globalize: any;
    export const messages: {};
    export const custom_localization_values: {};
    export function selectPlaceholder(): string;
    export function noDataText(): string;
    export function searchPlaceholder(): string;
    export function resolveFromPromises<T>(promises: DxPromise<any>[], createModel: () => T): DxDeferred<T>;
    export function isCustomizedWithUpdateLocalizationMethod(text: string): boolean;
    export function localizeWithUpdateLocalizationMethod(oldText: string): string;
    export function localize(val: string): any;
    export function formatDate(val: any): string;
    export function formatTime(val: any): string;
    export function parseDate(val: any, useDefault?: boolean, format?: string): Date;
    export function getWeekFirstDay(): number;
    export interface IArrayChanges<TItem> {
        added: Array<{
            item: TItem;
            index: number;
        }>;
        removed: Array<{
            item: TItem;
            index: number;
        }>;
    }
    export function subscribeProperty<T, K extends keyof T>(model: T, propertyName: K, callback: (newValue: T[K]) => void): () => void;
    export function subscribePropertyChange<T, K extends keyof T>(model: T, propertyName: K, callback: (args: {
        oldValue: T[K] | undefined;
        newValue: T[K];
    }) => void): () => void;
    export function subscribeProperties<T extends DevExpress.Analytics.Serializer.Native.IModel, K extends keyof T & string>(model: T, properties: Array<K> | "*", notifyChanges: () => void): () => void;
    type ItemOf<T, K extends keyof T> = T[K] extends Array<infer U> ? U : never;
    export function subscribeArrayChanges<T, K extends keyof T & string, TItem = ItemOf<T, K>>(model: T, propertyName: K, callback: (changes: IArrayChanges<TItem>) => void): () => void;
    export function syncArrayItems<T, K extends keyof T & string>(model: T, propertyName: K, callback: (item: ItemOf<T, K>) => void): () => void;
    export {};
    export function _defineProperty(legacyObject: any, realObject: any, propertyName: any, newPropertyName?: any): void;
    export function _definePropertyByString(rootObject: any, ...objectPathes: string[]): void;
    export function addDisposeCallback(element: Node, callback: () => any): void;
    export interface IGlobalSubscribableValue<T> {
        (newVal?: T): T;
        subscribe: (callback: (newVal: T) => void) => () => void;
        notifySubscribers: (newVal: T) => void;
    }
    export function globalValueAccessor<T>(value: IGlobalSubscribableValue<T>): DevExpress.Analytics.Serializer.Native.IValueAccessor<T>;
    export function createGlobalModuleVariableFunc<T>(defaultVal: T, onValueChanged?: (value: T) => void): IGlobalSubscribableValue<T>;
    export function compareArrays(array1: any[], array2: any[]): boolean;
    export function sameArrayItems<TLeft, TRight = TLeft>(left: readonly TLeft[], right: readonly TRight[], equal?: (leftItem: TLeft, rightItem: TRight) => boolean): boolean;
    export interface ILocalizationInfo {
        text: string;
        localizationId: string;
    }
    export interface IFileUploadOptions {
        accept?: string;
        type?: string;
        readMode?: string;
    }
    export enum SearchMode {
        contains = 0,
        startWith = 1
    }
    export interface ISearchOptions {
        globalMatch?: boolean;
        canUseRegex?: boolean;
        caseSensitive?: boolean;
        searchMode?: SearchMode;
    }
    export interface IFileUploadResult {
        content: string;
        contentType: string;
        format: string;
    }
    export function _getFileContent(content: string, readMode: string): string;
    export let uploadFile: (options: IFileUploadOptions) => DevExpress.Analytics.Internal.DxPromise<IFileUploadResult>;
    export const _replaceUploadFile: (newFunc: any) => any;
    export function setUploadFile(newFunc: any): void;
    export function compareEditorInfo(editor1: any, editor2: any): boolean;
    export function findMatchesInString(stringWhereSearch: string, searchPattern: string, options?: ISearchOptions): RegExpMatchArray;
    export function escapeToRegExp(value: String): string;
    export function stringRemove(value: string, start: number, count?: number): string;
    export function stringReplace(value: string, start: number, count?: number, newChar?: string): string;
    export function stringInsert(value: string, pos: number, subStr: string): string;
    export function formatUnicorn(format: string, ...args: any[]): string;
    export interface IModelAction {
        id?: string;
        action: (propertyName: string) => void;
        title: string;
        visible: (propertyName: string) => boolean;
        hint?: string | (() => string);
        weight?: number;
        itemTemplate?: string;
        innerTemplate?: {
            name: string;
            data: unknown;
        };
        items?: IModelAction[];
    }
    export type IControlPropertyStatus = "visible" | "disabled" | "modified" | "highlighted";
    export interface IControlPropertiesModel {
        isPropertyVisible?: (name: string, isPopularProperty?: boolean) => boolean;
        isPropertyDisabled?: (name: string) => boolean;
        isPropertyModified?: (name: string) => boolean;
        isPropertyHighlighted?: (name: string) => boolean;
        getModifiedPropertyDependencies?: (name: string) => DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getHighlightedPropertyDependencies?: (name: string) => DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getDisabledPropertyDependencies?: (name: string) => DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getVisiblePropertyDependencies?: (name: string) => DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getInfoPropertyDependencies?: () => DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getPath?: (name: string) => string;
        getPathPropertyDependencies?: (name: string) => DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getActionsPropertyDependencies?: (name: string) => DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getActionClassName?: (name: string) => Record<string, boolean> | string;
        getMenuBoxTemplate?: (name: string) => string;
        getInfo?: () => DevExpress.Analytics.Utils.ISerializationInfoArray;
        actions?: IModelAction[];
        controlType?: string;
        actionProviders?: IModelActionProvider[];
    }
    export function modelInfoSources(model: IControlPropertiesModel): DevExpress.Analytics.Serializer.Native.DerivedSource[];
    export function followModelInfo(model: IControlPropertiesModel, callback: () => void, callNow?: boolean): () => void;
    export type IModelActionProvider = {
        getActions: (name: string) => IModelAction[];
    };
    export interface IUndoEngine {
        start: () => void;
        end: () => void;
    }
    export enum KeyboardEnum {
        Plus = "+",
        Minus = "-",
        Equal = "=",
        Tab = "Tab",
        Delete = "Delete",
        Enter = "Enter",
        Esc = "Escape",
        Space = " ",
        End = "End",
        Home = "Home",
        PageUp = "PageUp",
        PageDown = "PageDown",
        ArrowLeft = "ArrowLeft",
        ArrowUp = "ArrowUp",
        ArrowRight = "ArrowRight",
        ArrowDown = "ArrowDown"
    }
    export enum KeyboardCodesEnum {
        Tab = 9,
        Enter = 13,
        Esc = 27,
        Space = 32,
        End = 35,
        Home = 36,
        Left = 37,
        Up = 38,
        Right = 39,
        Down = 40
    }
    export type IKeyboardCodesEnum = {
        [key in keyof typeof KeyboardCodesEnum]?: (e: any, index?: number) => boolean;
    };
    export interface IPropertiesAccessibilityProvider {
        isPropertyVisible(editor: DevExpress.Analytics.Widgets.Editor): boolean;
        isPropertyDisabled(editor: DevExpress.Analytics.Widgets.Editor): boolean;
        getVisiblePropertyDependencies(editor: DevExpress.Analytics.Widgets.Editor): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getDisabledPropertyDependencies(editor: DevExpress.Analytics.Widgets.Editor): DevExpress.Analytics.Serializer.Native.DerivedSource[];
    }
    export class PropertiesAccessibilityProvider implements IPropertiesAccessibilityProvider {
        isPropertyVisible(editor: DevExpress.Analytics.Widgets.Editor): boolean;
        getVisiblePropertyDependencies(editor: DevExpress.Analytics.Widgets.Editor): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getDisabledPropertyDependencies(editor: DevExpress.Analytics.Widgets.Editor<unknown, IControlPropertiesModel>): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        private _getPropertyInfoDependencies;
        isPropertyDisabled(editor: DevExpress.Analytics.Widgets.Editor): boolean;
        private _calculateAccessibilityByPropertyInfo;
    }
    export const defaultAccessibilityProvider: PropertiesAccessibilityProvider;
    export interface IHoverInfo {
        isOver: boolean;
        x: number;
        y: number;
        offsetX?: number;
        offsetY?: number;
        isNotDropTarget?: boolean;
        trackPosition: (x: number, y: number) => void;
    }
    export class HoverInfo extends BaseEmptyModel implements IHoverInfo {
        isOver: boolean;
        x: number;
        y: number;
        offsetX?: number;
        offsetY?: number;
        isNotDropTarget?: boolean;
        constructor(isNotDropTarget?: boolean);
        trackPosition(x: number, y: number): void;
    }
    export function getTypeNameFromFullName<T extends string = string>(controlType: string): string;
    export function getShortTypeName(controlType: string): string;
    export function getControlTypeName(value: any): string;
    export function getControlFullName(value: any): string;
    export function getImageClassName(_controlType: string, isTemplate?: boolean): string;
    export function getUniqueNameForNamedObjectsArray(objects: any[], prefix: string, names?: string[]): string;
    export function getUniqueName(names: string[], prefix: string, inculdeFirst?: boolean): string;
    export function getToolboxItems(controlsMap: {
        [key: string]: DevExpress.Analytics.Elements.IElementMetadata;
    }, defaultGroup?: string): DevExpress.Analytics.Utils.ToolboxItem[];
    export function blur(element: Element): void;
    export const DESIGNER_ROOT_SELECTOR = ".dx-designer";
    export interface ICodeResolverTask {
        $promise: DxPromise<any>;
        dispose: () => void;
    }
    export interface ICodeResolverOptions {
        timeOut?: number;
        priority?: Priority;
    }
    export enum Priority {
        Low = 0,
        High = 1
    }
    class PriorityQueue {
        private _highQueue;
        private _lowQueue;
        enqueue(id: string, options?: ICodeResolverOptions): void;
        dequeue(): string;
        top(): string;
        remove(id: string): void;
        get length(): number;
    }
    export class CodeResolver {
        protected _queue: PriorityQueue;
        protected _queueObj: {
            [key: string]: () => void;
        };
        private _done;
        private _doneOnce;
        clear(): void;
        done(callback: any): void;
        doneOnce(callback: any): void;
        protected initQueue(): PriorityQueue;
        protected remove(id: string): void;
        private _executeNext;
        execute(func: any, options?: ICodeResolverOptions): ICodeResolverTask;
        protected runCompletions(): void;
    }
    export const globalResolver: CodeResolver;
    export {};
    export interface IShortcutActionList {
        processShortcut: (e: KeyboardEvent) => void;
        toolbarItems: DevExpress.Analytics.Utils.IAction[];
        enabled?: () => boolean;
    }
    export class KeyboardHelperBase extends Disposable {
        private _processShortcut;
        processShortcut(e: KeyboardEvent, index?: number): boolean;
        processChildrenShortcut(e: KeyboardEvent, index?: number): boolean;
        shortcutMap: IKeyboardCodesEnum;
        childrenShortcutMap: IKeyboardCodesEnum;
    }
    export class KeyboardHelper extends KeyboardHelperBase {
        private _selection;
        private _undoEngine;
        constructor(selection: ISelectionProvider, undoEngine?: () => DevExpress.Analytics.Utils.UndoEngine);
        processEsc(): void;
        moveSelectedControls(leftUp: boolean, isHoriz: boolean, sign: number): void;
    }
    export class KeyDownHandlersManager extends Disposable {
        private _handlers;
        private _targetElement;
        private _eventName;
        private _listener;
        private _getRoot;
        private _getTargetRoot;
        private _shouldHandle;
        private _ownsTarget;
        private _dispatch;
        dispose(): void;
        constructor(targetElement: HTMLElement | Window);
        getHandlersCount(): number;
        bindHandler(handler: (e: Event) => void, enabled?: () => boolean, scope?: HTMLElement, eventName?: string): () => void;
    }
    export function GetWindowKeyDownHandlersManager(): KeyDownHandlersManager;
    export type DateTimeOffsetForm = "iso" | "criteria";
    export interface IDateTimeOffsetParts {
        date: Date;
        offset: string;
    }
    export function parseOffset(text: unknown): number | null;
    export function formatOffset(minutes: number): string;
    export function localOffset(date: Date): string;
    export function normalizeDateTimeOffset(text: unknown, form: DateTimeOffsetForm): string | null;
    export function replaceOffset(text: unknown, offset: string, form: DateTimeOffsetForm): string | null;
    export function replaceDate(text: unknown, date: Date, form: DateTimeOffsetForm): string | null;
    export function parseDateTimeOffset(text: unknown): IDateTimeOffsetParts | null;
    export function serializeDateTimeOffset(date: Date, form: DateTimeOffsetForm, offset?: string): string | null;
    export function defaultDateTimeOffset(form: DateTimeOffsetForm): string;
    export function isDateTimeOffsetLiteral(text: string): boolean;
    export function integerValueConverter(val: any, defaultValue: any, type?: any): any;
    export function enumValueConverter(val: any, defaultValue: any, valuesList: any): any;
    export interface IValidateExpressionOptions {
        fieldListProvider: DevExpress.Analytics.Utils.IItemsProvider;
        expression: string;
        path: string;
        rootItems?: string[];
    }
    export function validateExpression(options: IValidateExpressionOptions): DevExpress.Analytics.Internal.DxPromise<any>;
    export function floatValueConverter(val: any, defaultValue: any, type?: any): any;
    export let isDarkTheme: (theme?: string) => boolean;
    export function _setIsDarkTheme(callback: any): void;
    export function setCursorInFunctionParameter(paramCount: any, editor: any, insertValue: any): void;
    export function isList(data: DevExpress.Analytics.Utils.IDataMemberInfo): boolean;
    export function getParentContainer(el: HTMLElement, container?: string): HTMLElement;
    export function isNullOrEmptyString(str: string): boolean;
    export interface IActionListBaseViewModel extends IViewModel {
        toolbarItems: DevExpress.Analytics.Utils.IActionViewModel[];
        processShortcut: (e: KeyboardEvent) => void;
        enabled: () => boolean;
    }
    export function createActionListBaseViewModel(this: ActionListsBase, base: DevExpress.Analytics.Serializer.Native.IViewModel): IActionListBaseViewModel;
    export function createBaseActionViewModel(this: ActionListsBase, action: DevExpress.Analytics.Utils.IAction, index: number): DevExpress.Analytics.Utils.IActionViewModel;
    export function isTextEditingElement(element: HTMLElement): boolean;
    export class ActionListsBase extends BaseRenderingModel<IActionListBaseViewModel> implements IShortcutActionList {
        createViewModel(): IActionListBaseViewModel;
        constructor(enabled?: () => boolean);
        subscribeOnChanges<T extends DevExpress.Analytics.Utils.IAction = DevExpress.Analytics.Utils.IAction>(action: T, viewModelAction: DevExpress.Analytics.Utils.IActionViewModel, propertyNames: Array<keyof T>): void;
        subscribe<T, K extends keyof T>(model: T, propertyName: K, callback: (newValue?: T[K]) => void): void;
        createActionViewModel(action: DevExpress.Analytics.Utils.IAction, index: number): DevExpress.Analytics.Utils.IActionViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ActionListsBase>): void;
        mapActionToViewModels(actions: DevExpress.Analytics.Utils.IAction[]): DevExpress.Analytics.Utils.IActionViewModel[];
        getActions(): BaseAction[];
        protected customizeActions(actions: DevExpress.Analytics.Utils.IAction[], customizeCallback?: (actions: DevExpress.Analytics.Utils.IAction[]) => void): BaseAction[];
        actionAvailableAtTarget(action: DevExpress.Analytics.Utils.IAction, e: Event): boolean;
        processShortcut(e: KeyboardEvent): void;
        shouldIgnoreProcessing(e: Event): boolean;
        enabled: () => boolean;
        accessibilityAnnouncer?: (message: string) => void;
        toolbarItems: BaseAction[];
    }
    export class BaseAction extends BaseRenderingModel<DevExpress.Analytics.Utils.IActionViewModel> implements IAction {
        constructor(model?: DevExpress.Analytics.Utils.IAction);
        _disabledOverride: boolean;
        _visibleOverride: boolean;
        private deriveState;
        protected disabledSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        protected visibleSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        private actionList?;
        private indexInActionList?;
        createViewModel(): DevExpress.Analytics.Utils.IActionViewModel;
        getViewModel(parent?: ActionListsBase, index?: number): DevExpress.Analytics.Utils.IActionViewModel;
        getAccessibilityActivationMessage(): string;
        imageClassName: string;
        imageTemplateName: string;
        disabled: boolean;
        visible: boolean;
        selected: boolean;
        text: string;
        textId: string;
        id: string;
        templateName: string;
        hasSeparator: boolean;
        contentData: any;
        hotKey: DevExpress.Analytics.Utils.IHotKey | DevExpress.Analytics.Utils.IHotKey[];
        clickAction: (model?: any) => void;
        displayExpr: (value: any) => string;
        protected isVisible(): boolean;
        protected isDisabled(): boolean;
    }
    export const sizeFake: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const locationFake: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export interface IUnitProperties<M> {
        [key: string]: (o: M) => DevExpress.Analytics.Serializer.Native.IValueAccessor<number>;
    }
    export function roundingXDecimals(value: number, useFloor?: boolean, x?: number): number;
    export type MeasureUnit = "HundredthsOfAnInch" | "TenthsOfAMillimeter" | "Pixels" | "Inches" | "Millimeters";
    export const unitPerInch: {
        [key in MeasureUnit]: number;
    };
    export function getPaperSize(kind: string, precision?: number): DevExpress.Analytics.Elements.INumericSize;
    export function calculateValueByDpi({ value, newDpi, oldDpi }: {
        value: number;
        newDpi: number;
        oldDpi?: number | null;
    }): number;
    export function unitsToPixel(val: number, measureUnit: MeasureUnit, zoom?: number): number;
    export function pixelToUnits(val: number, measureUnit: MeasureUnit, zoom: number): number;
    export interface IStyleContainer {
        rtl?: () => boolean | undefined;
        borderWidth?: number;
        borderColor?: string;
        borders?: string;
        borderDashStyle?: string;
        borderDefault?: string;
        backColor?: string;
        foreColor?: string;
        font?: string;
        wordWrap?: boolean;
        multiline?: boolean;
        lineWidth?: number;
        lineSpacing?: number;
        width?: number;
        paddingObj?: DevExpress.Analytics.Elements.PaddingModel;
        padding?: DevExpress.Analytics.Elements.PaddingModel | string;
        textAlignment?: string;
        lineStyle?: string;
        angle?: number;
        size?: DevExpress.Analytics.Elements.ISize;
        borderDashStyleCrossband?: string;
        root?: unknown;
    }
    export function patchPositionByRTL(position: string, rtl: boolean): string;
    export class CssCalculator {
        private _rtlLayout;
        static DEFAULT_BORDER: string;
        private _control;
        private _getPixelValueFromUnit;
        private _patchPosition;
        private _getBorderWidth;
        createBorder(dashStyle: string, width: number, color: string, positions: string, position: string): {
            stroke: string;
            strokeWidth: string;
            strokeDasharray?: string;
        };
        createControlBorder(borderStyle: string, width: number, color: string, positions: string, position: string, defaultColor?: string): Record<string, string>;
        createBorders(borderStyle: string, width: number, color: string, positions: string, defaultColor?: string): any;
        createZipCodeFont(height: number): Record<string, string>;
        createFont(fontString: string): Record<string, string>;
        createVerticalAlignment(alignment: string): {
            verticalAlign?: string;
        };
        createHorizontalAlignment(alignment: string): {
            textAlign?: string;
        };
        createStrokeDashArray(style: string, width: number): string;
        createWordWrap(wordwrap: boolean, multiline: boolean): Record<string, string>;
        createAngle(angle: number): {
            "-webkit-transform": string;
            "-moz-transform": string;
            "-o-transform": string;
            "-ms-transform": string;
            transform: string;
        };
        createLineSpacing(lineSpacing?: number): {
            "line-height": string;
            "margin-top": string;
            overflow: string;
            "scrollbar-width": string;
        };
        constructor(control: IStyleContainer, _rtlLayout: (() => boolean) | boolean);
        borderCss: (zoom?: number) => Record<string, string>;
        fontCss: () => Record<string, string>;
        zipCodeFontCss: (fontSize?: number) => Record<string, string>;
        textAlignmentCss: () => Record<string, string>;
        foreColorCss: () => Record<string, string>;
        paddingsCss: () => Record<string, string>;
        backGroundCss: () => Record<string, string>;
        stroke: () => Record<string, string>;
        strokeWidth: () => Record<string, string>;
        strokeWidthWithWidth: () => Record<string, string>;
        strokeDashArray: () => Record<string, string>;
        strokeDashArrayWithWidth: () => Record<string, string>;
        crossBandBorder: (position: string) => Record<string, string>;
        angle: () => Record<string, string>;
        wordWrapCss: () => Record<string, string>;
        lineSpacingCss: () => {
            "line-height"?: string;
            "margin-top"?: string;
            "overflow"?: string;
            "scrollbar-width"?: string;
        };
        cellBorder: (position: string, zoom: number) => Record<string, string>;
        zipCodeAlignment: () => Record<string, string>;
        contentSizeCss(controlSurfaceWidth: number, controlSurfaceHeight: number, zoom?: number, borders?: string, paddings?: DevExpress.Analytics.Elements.PaddingModel): {
            top: number;
            left: number;
            right: number;
            bottom: number;
            width: number;
            height: number;
        };
    }
    export function createReverseArrayMapCollection<TOwner, K extends keyof TOwner & string, T>(owner: TOwner, propertyName: K, target: T[], createItem: (item: any) => T): DevExpress.Analytics.Utils.IDisposable;
    export function spliceChangedRange<T>(target: T[], source: T[]): void;
    export function createArrayMapCollection<TOwner, K extends keyof TOwner & string, T>(owner: TOwner, propertyName: K, target: T[], createItem: (item: any) => T): DevExpress.Analytics.Utils.IDisposable;
    export function sortArray<T>(array: T[], comparer: (a: T, b: T) => number): T[];
    export function removeAllFromArray<T>(array: T[], predicate: (item: T) => boolean): T[];
    export function removeFromArray<T>(array: T[], item: T): boolean;
    export function getFirstItemByPropertyValue<T>(array: T[], propertyName: string, propertyValue: any, _fromIndex?: number): T;
    export function findFirstItemMatchesCondition<T>(array: T[], predicate: (item: T) => boolean): T;
    export const find: typeof findFirstItemMatchesCondition;
    export function binaryIndexOf<T>(ar: T[], el: T, compare: (a: T, b: T) => number): number;
    export interface ISnapLine {
        position: number;
        limitInf: number;
        limSup: number;
    }
    export class SnapLineSurface {
        private static _blankPosition;
        private _position;
        transform(): string;
        updatePosition(position: {
            top: number;
            left: number;
            width: number;
            height: number;
        }): void;
        reset(): void;
    }
    export class SnapLinesCollector {
        private _verticalSnapLines;
        private _horizontalSnapLines;
        private _snapTargetToIgnore;
        private _appendSnapLine;
        private _collectSnaplines;
        _getCollection(parent: any): {
            rect: DevExpress.Analytics.Elements.IArea;
        }[];
        _enumerateCollection(parent: any, parentAbsoluteProsition: {
            top: number;
            left: number;
        }, callback: (item: any, itemAbsoluteRect: {
            left: number;
            right: number;
            top: number;
            bottom: number;
        }) => void): void;
        collectSnaplines(root: any, snapTargetToIgnore: any): {
            vertical: ISnapLine[];
            horizontal: ISnapLine[];
        };
    }
    export const convertToCssPixelUnits: (value: number) => string;
    export const convertFromCssPixelUnits: (value: string) => number;
    export interface ISnapLinesHelperViewModel extends IViewModel {
        snapLineTransforms: string[];
    }
    export class SnapLinesHelper extends BaseRenderingModel<ISnapLinesHelperViewModel> {
        deferredUpdateViewModel(): boolean;
        static snapTolerance: number;
        private _snapTolerance;
        private _surfaceContext;
        private _snapLinesCollector;
        private _findClosestSnapLine;
        _getActiveSnapLines(position1: number, position2: number, snapLines: ISnapLine[]): {
            lines: any[];
            distance: number;
        };
        constructor(surface?: () => DevExpress.Analytics.Elements.ISurfaceContext, snapTolerance?: number, snapLinesCollector?: SnapLinesCollector);
        snapLineTransforms: string[];
        private readTransforms;
        private publishTransforms;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<SnapLinesHelper>): void;
        createViewModel(): ISnapLinesHelperViewModel;
        updateSnapLines(snapTargetToIgnore?: any): void;
        deactivateSnapLines(): void;
        activateSnapLines(position: {
            left: number;
            top: number;
            right: number;
            bottom: number;
        }): {
            left: number;
            top: number;
        };
        snapPosition(position: number, horizontal: boolean): number;
        getSnappingMode(): string;
        roundToGridSize(value: any): number;
        snapToGrid(uiElement: any, dropTarget: any): void;
        snapLineSurfaces: SnapLineSurface[];
        verticalSnapLines: ISnapLine[];
        horizontalSnapLines: ISnapLine[];
    }
    export class DragHelperControlRectangle extends Rectangle {
        position: number;
        constructor(position: number, left?: number, top?: number, width?: number, height?: number);
    }
    export interface IDragHelperCustomData {
        template: string;
        data?: any;
    }
    export interface IDragHelperContentViewModel extends IRectangleViewModel {
        controls: DevExpress.Analytics.Elements.IRectangleViewModel[];
        customData: IDragHelperCustomData;
        isLocked: boolean;
    }
    export class DragHelperContent extends Rectangle<IDragHelperContentViewModel> {
        private _selectionProvider;
        private get _isEmpty();
        constructor(selectionProvider: ISelectionProvider);
        reset(): void;
        controls: Array<DragHelperControlRectangle | DevExpress.Analytics.Elements.Rectangle>;
        customData: IDragHelperCustomData;
        template: string;
        update(surface: DevExpress.Analytics.Elements.SurfaceElementBase<any>): void;
        setContent(area: DevExpress.Analytics.Elements.Rectangle, customData?: IDragHelperCustomData): void;
        isLocked: boolean;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<DragHelperContent>): void;
        createViewModel(): IDragHelperContentViewModel;
    }
    export function findSurface<T extends string = string>(viewModel: DevExpress.Analytics.Elements.IElementModel): ISelectionTarget<T>;
    export function getControlNewAbsolutePositionOnResize(snapHelper: SnapLinesHelper, absolutePosition: {
        top: number;
        left: number;
    }, ui: {
        originalSize: DevExpress.Analytics.Elements.INumericSize;
        size: DevExpress.Analytics.Elements.INumericSize;
    }, delta: {
        x: number;
        y: number;
        width: number;
        height: number;
    }): {
        top: number;
        left: number;
        bottom: number;
        right: number;
    };
    export function getControlRect(element: IJQueryWrapper, control: ISelectionTarget, surface: DevExpress.Analytics.Elements.ISurfaceContext): {
        top: number;
        left: number;
        width: number;
        height: number;
    };
    export function minHeightWithoutScroll(element: HTMLElement): number;
    export function chooseBetterPositionOf(html: any, designer: any): any;
    export function updateSurfaceContentSize(setSurfaceSize: (value: number) => void, root: Element, rtl?: boolean): () => void;
    export class DragDropHandler extends BaseEmptyModel {
        dispose(): void;
        static started: DevExpress.Analytics.Internal.IGlobalSubscribableValue<boolean>;
        protected getTarget(event: MouseEvent): HTMLElement;
        protected _snapDisabled: boolean;
        surface: () => DevExpress.Analytics.Elements.ISurfaceContext;
        selection: SurfaceSelection;
        snapHelper: SnapLinesHelper;
        dragHelperContent: DragHelperContent;
        _size: DevExpress.Analytics.Elements.Size;
        _getAbsoluteSurfacePosition(uiElement: any): {
            left: number;
            top: number;
        };
        constructor(surface: () => DevExpress.Analytics.Elements.ISurfaceContext, selection: SurfaceSelection, undoEngine?: () => DevExpress.Analytics.Utils.UndoEngine, snapHelper?: SnapLinesHelper, dragHelperContent?: DragHelperContent);
        addControl(control: any, dropTargetSurface: any, size: any): void;
        recalculateSize(size: DevExpress.Analytics.Elements.ISize): void;
        helper(draggable: any, event?: any): IJQueryWrapper | void;
        canDrop(dropTarget: any, controlModel: any, metaData: any): boolean;
        startDrag(_: any): void;
        drag(event: MouseEvent, uiElement: any, draggableModel: any): void;
        stopDrag: (uiElement: any, draggableModel: any, event?: any) => void;
        doStopDrag(uiElement: any, draggableModel: any, event?: any): void;
        parent: () => IJQueryWrapper;
        cursor: string;
        containment: string;
        alwaysAlt: boolean;
        snapToGridOnCreateControl: boolean;
    }
    export interface ISelectingEvent {
        control: ISelectionTarget;
        cancel: boolean;
        ctrlKey?: boolean;
    }
    export interface ISelectionTarget<T extends string = string> {
        rect: DevExpress.Analytics.Elements.IArea;
        absoluteRect?: DevExpress.Analytics.Elements.IArea;
        focused: boolean;
        selected: boolean;
        underCursor: IHoverInfo;
        allowMultiselect: boolean;
        locked: boolean;
        canDrop: () => boolean;
        canDropSources?: () => DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getControlModel: () => DevExpress.Analytics.Elements.ElementModel<T>;
        checkParent: (surfaceParent: ISelectionTarget<T>) => boolean;
        parent: ISelectionTarget<T>;
        getChildrenCollection: () => Array<ISelectionTarget<T>>;
        dragCallback?: (item: DevExpress.Analytics.Widgets.Internal.TreeListItemModel) => void;
        dropCallback?: (item: DevExpress.Analytics.Widgets.Internal.TreeListItemModel) => void;
        findNextSelection?: () => ISelectionTarget<T>;
    }
    export interface ISelectionProvider<T extends string = string> extends IDisposable, IModel {
        focused: ISelectionTarget<T>;
        selectedItems: ISelectionTarget<T>[];
        selectionChanged: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        initialize(surface?: ISelectionTarget<T>): void;
        selecting(event: ISelectingEvent): void;
        unselecting(surface: ISelectionTarget<T>): void;
        swapFocusedItem(surface: ISelectionTarget<T>): void;
        ignoreMultiSelectProperties?: string[];
        selectionWithCtrl(surface?: ISelectionTarget<T>): void;
        applySelection(): void;
    }
    export class SurfaceSelection extends BaseEmptyModel implements ISelectionProvider {
        ignoreMultiSelectProperties: string[];
        dispose(): void;
        focused: ISelectionTarget;
        private _focused;
        private _firstSelected;
        private _selectedControls;
        private _selectionChanged;
        private _selectedControlsInner;
        private _removeFromSelection;
        private applyFocus;
        resetTabPanelFocus(): void;
        constructor(ignoreMultiSelectProperties?: string[]);
        get selectedItems(): ISelectionTarget<string>[];
        selectionChanged: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        clear(): void;
        reset(): void;
        applySelection(): void;
        selectItems(items: ISelectionTarget[]): void;
        updateSelection(control: ISelectionTarget): void;
        swapFocusedItem(control: ISelectionTarget): void;
        initialize(control?: ISelectionTarget): void;
        clickHandler(control?: ISelectionTarget, event?: {
            ctrlKey: boolean;
            metaKey: boolean;
        }): void;
        selecting(event: ISelectingEvent): void;
        unselecting(control: ISelectionTarget): void;
        selectionWithCtrl(control: ISelectionTarget): void;
        dropTarget: ISelectionTarget;
        expectClick: boolean;
        started: boolean;
        disabled: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
    }
    export function objectsVisitor(target: any, visitor: (target: any) => any, visited?: any[], skip?: Array<string>): void;
    export function collectionsVisitor(target: unknown, visitor: (collection: unknown[], owner?: unknown, propertyName?: string) => void, collectionsToProcess?: string[], visited?: any[]): void;
    export interface IDesignerPart {
        id: string;
        templateName: string;
        model: any;
        viewModel?: any;
    }
    export function resolvePartData(part: IDesignerPart): unknown;
    export class SelectionDragDropHandler extends DragDropHandler {
        adjustDropTarget(dropTargetSurface: ISelectionTarget): ISelectionTarget;
        constructor(surface: () => DevExpress.Analytics.Elements.ISurfaceContext, selection: SurfaceSelection, undoEngine: () => DevExpress.Analytics.Utils.UndoEngine, snapHelper: SnapLinesHelper, dragHelperContent: DragHelperContent);
        startDrag(control: ISelectionTarget): void;
        drag(event: any, uiElement: any, draggable: any): void;
        getLocation(adjustedTarget: any, item: any): DevExpress.Analytics.Elements.IArea;
        ajustLocation(adjustedTarget: any, item: any): void;
        doStopDrag(uiElement: any, _: any): void;
    }
    export class ToolboxDragDropHandler extends DragDropHandler {
        private _controlsFactory;
        constructor(surface: () => DevExpress.Analytics.Elements.ISurfaceContext, selection: SurfaceSelection, undoEngine: () => DevExpress.Analytics.Utils.UndoEngine, snapHelper: SnapLinesHelper, dragHelperContent: DragHelperContent, controlsFactory: DevExpress.Analytics.Utils.ControlsFactory);
        helper(draggable: any): void;
        doStopDrag(uiElement: any, draggableModel: any): void;
    }
    export function processTextEditorHotKeys(event: KeyboardEvent, delegates: any): void;
    export interface IInlineTextEditViewModel extends IViewModel {
        text: string;
        visible: boolean;
        element: HTMLElement;
        keypressAction: (args: {
            event: any;
        }) => void;
        show: (element: HTMLElement) => void;
        onValueChanged: (event: DevExpress.ui.dxTextArea.ValueChangedEvent) => void;
    }
    export class InlineTextEdit extends BaseRenderingModel<IInlineTextEditViewModel> {
        _showInline: boolean;
        text: string;
        visible: boolean;
        element: HTMLElement;
        keypressAction: any;
        show: any;
        deferredUpdateViewModel(): boolean;
        createViewModel(): IInlineTextEditViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<InlineTextEdit>): void;
        constructor(selection: ISelectionProvider);
    }
    export class CustomSortedArrayStore extends CustomStore<unknown, unknown> {
        static _sortItems(items: any[], sortPropertyName: string): any[];
        static _createOptions(items: any, sortPropertyName: any): DevExpress.data.CustomStore.Options;
        constructor(items: any[], sortPropertyName?: string);
    }
    export class SortedArrayStore extends ArrayStore<unknown, unknown> {
        constructor(options: any, sortPropertyName?: string);
    }
    export type DxDataSource<TItem = unknown, TKey = unknown> = DevExpress.data.DataSource<TItem, TKey>;
    export type DxCustomStore<TItem = unknown, TKey = unknown> = DevExpress.data.CustomStore<TItem, TKey>;
    export type DxDataSourceLike = DevExpress.ui.dxDropDownBox.Properties["dataSource"];
    export interface IControlsStoreViewModel extends IViewModel {
        dataSource: DxDataSource;
        visible: boolean;
    }
    export class ControlsStore<T extends DevExpress.Analytics.Serializer.Native.IModel = DevExpress.Analytics.Serializer.Native.IModel> extends BaseRenderingModel<IControlsStoreViewModel> {
        deferredUpdateViewModel(): boolean;
        private filter;
        private _filterChanged;
        constructor(owner: T, propertyName: keyof T & string);
        dataSource: DxDataSource;
        visible: boolean;
        getFilter(): (item: unknown) => boolean;
        setFilter(filter: (item: unknown) => boolean): void;
        resetFilter(): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ControlsStore<T>>): void;
        createViewModel(): IControlsStoreViewModel;
    }
    export interface ICopyPasteStrategy {
        createChild(pasteTarget: DevExpress.Analytics.Elements.ElementModel, info: {}): DevExpress.Analytics.Elements.ElementModel;
        calculateDelta(selection: ISelectionTarget, pasteTargetSurface: ISelectionTarget, minPoint: DevExpress.Analytics.Elements.IPoint): {
            x: number;
            y: number;
        };
        canPaste?(pasteTarget: DevExpress.Analytics.Elements.ElementModel, info: {}): boolean;
        createSelfRestoringItems?: (model: DevExpress.Analytics.Elements.ElementModel, seriazlizer: DevExpress.Analytics.Utils.IModelSerializer) => Array<{
            restore: () => void;
        }>;
    }
    export const copyPasteStrategy: ICopyPasteStrategy;
    export class CopyPasteHandler {
        private _copyPasteStrategy;
        private _selectionProvider;
        private _copyInfo;
        constructor(selectionProvider: ISelectionProvider, _copyPasteStrategy?: ICopyPasteStrategy);
        hasPasteInfo: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        canCopy(): boolean;
        canPaste(): boolean;
        copy(): void;
        cut(): void;
        paste(): void;
    }
    export function deleteSelection(selection: ISelectionProvider, selectedObject?: any): void;
    export function parseZoom(val: string): number;
    export interface IActionListViewModel extends IActionListBaseViewModel {
        menuItems: DevExpress.Analytics.Utils.IActionViewModel[];
    }
    export class ActionLists extends ActionListsBase {
        createViewModel(): IActionListViewModel;
        _registerAction(container: Array<DevExpress.Analytics.Utils.IAction>, action: DevExpress.Analytics.Utils.IAction): void;
        private _keyboardHelper;
        constructor(surfaceContext: DevExpress.Analytics.Serializer.Native.IValueAccessor<ISurfaceContext>, selection: ISelectionProvider, undoEngine: DevExpress.Analytics.Serializer.Native.IValueAccessor<UndoEngine>, customizeActions?: (actions: DevExpress.Analytics.Utils.IAction[]) => void, enabled?: () => boolean, copyPasteStrategy?: ICopyPasteStrategy, zoomStep?: number, locked?: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>);
        processShortcut(e: KeyboardEvent): void;
        getActions(): BaseAction[];
        menuItems: BaseAction[];
    }
    export interface IResizableOptions {
        minimumHeight?: number;
        minimumWidth?: number;
        maximumWidth?: number;
        maximumHeight?: number;
        start?: (event: MouseEvent, ui?: any) => void;
        stop?: () => void;
        resize?: (event: MouseEvent, element: Element, boundsDiff: DevExpress.Analytics.Elements.IArea) => void;
        starting?: (event: MouseEvent, container: HTMLElement) => void;
        resizing?: (boundsDiff: DevExpress.Analytics.Elements.IArea) => void;
        stopped?: () => void;
        $element?: Element;
        disabled?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<boolean>;
        started?: boolean;
        selectedNodes?: HTMLElement[];
        snapHelper?: SnapLinesHelper;
        handleClassName?: string;
        handles: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>;
        forceResize?: (options: IForceResizeOptions) => void;
    }
    export interface IForceResizeOptions {
        size: DevExpress.Analytics.Elements.Size;
        delta: {
            dx: number;
            dy: number;
            dw: number;
            dh: number;
        };
        element: Element;
    }
    export function initializeBaseResizableOptions(values: IResizableOptions): IResizableOptions;
    export function initializeResize(element: HTMLElement, options: IResizableOptions, elementModel?: any): () => void;
    export class Resizable extends Disposable {
        private _element;
        private _options;
        private _elementModel?;
        static inProcess: boolean;
        static readonly handleClass: string;
        static readonly handleClassSelector: string;
        static readonly resizableElementClass = "ui-resizable";
        readonly _defaultMinSize = 1;
        private _bodyEvents;
        private _startResizeMousePosition;
        private _resizeDirection;
        private _resizeHandles;
        private _initResize;
        private _mouseMove;
        private _mouseUp;
        private snapGridDiff;
        private _mouseDown;
        private _initResizeHandle;
        private _getBoundsDiff;
        constructor(_element: HTMLElement, _options: IResizableOptions, _elementModel?: any);
        initialize(): Resizable;
        dispose(): void;
    }
    export function getResizeDirection(currentClassList: DOMTokenList): string;
    export function getResizableOptions($element: HTMLElement, panelOffset: number, minWidth: number, position: string, startPosition: string, setWidth: (newVal: number) => void, disabled?: boolean): IResizableOptions;
    export const accessibilityFontSizeZoomFactor: DevExpress.Analytics.Internal.IGlobalSubscribableValue<number>;
    export const calculateWithZoomFactor: (value: number) => number;
    export class AccessibilityControlElementBase extends Disposable {
        element: HTMLElement;
        private _eventListeners;
        dispose(): void;
        constructor(element: HTMLElement);
        addListener(element: HTMLElement, eventType: string, handler: any): void;
        setTabIndex(index: string): void;
        setFocus(): void;
    }
    export interface IAccessibilityLiveRegion {
        element: HTMLElement | null;
        changeText: ((text: string, timeout?: number) => ReturnType<typeof setTimeout> | undefined) | null;
    }
    export interface IMutationObserverArgs {
        onInitialized: (element: HTMLElement, accessibilityCompliant: boolean) => void;
        onDomUpdated: () => void;
        onCleanUp: () => void;
        controlElementClassName?: string;
    }
    export class AccessibilityKeyboardHelperBase extends KeyboardHelperBase implements IMutationObserverArgs {
        childrenInitialized: boolean;
        accessibilityCompliantEnabled: boolean;
        focusFirstFocusableDescendant: boolean;
        controlElementClassName: string;
        controlElements: AccessibilityControlElementBase[];
        startIndex: number;
        liveRegionId: string;
        private _unbindActiveHandler;
        private _prevActiveElement;
        private _eventListeners;
        private _elementContainer;
        private _liveRegions;
        private _disposeItems;
        constructor();
        getElements(predicate?: (elt: Element) => boolean): any;
        initialize(predicate?: (elt: Element) => boolean, elements?: any): void;
        getIndexByElement(htmlElement: any): number;
        createControlElement(element: HTMLElement, index?: number): AccessibilityControlElementBase;
        setTabIndexes: (index: any) => void;
        getContainer(): HTMLElement;
        changeFocus(index: number, roundTrip?: boolean): number;
        bindHandler(elementContainer: HTMLElement): void;
        handleEscKey(e: any, index?: any): boolean;
        handleTabKey(e: any): boolean;
        handleShiftTabKey(e: any): boolean;
        handleEnterKey(e: any): boolean;
        handleSpaceKey(e: any): boolean;
        handleEndKey(e: any): boolean;
        handleHomeKey(e: any): boolean;
        handleUpArrowKey(e: any): boolean;
        handleDownArrowKey(e: any): boolean;
        handleLeftArrowKey(e: any): boolean;
        handleRightArrowKey(e: any): boolean;
        itemHandleHomeKey(e: any, index?: any): boolean;
        itemHandleEndKey(e: any, index?: any): boolean;
        itemHandleLeftArrowKey(e: any, index?: any): boolean;
        itemHandleRightArrowKey(e: any, index?: any): boolean;
        itemHandleEnterKey(e: any, index?: any): boolean;
        itemHandleSpaceKey(e: any, index?: any): boolean;
        itemHandleUpArrowKey(e: any, index?: any): boolean;
        itemHandleDownArrowKey(e: any, index?: any): boolean;
        itemHandleTabKey(e: any, index?: any): boolean;
        itemHandleShiftTabKey(e: any, index?: any): boolean;
        itemHandleEscKey(e: any, index?: any): boolean;
        setFocusToPrevious(currentIndex: number, roundTrip?: boolean): number;
        setFocusToNext(currentIndex: number, roundTrip?: boolean): number;
        clickHandler(e: any, index: any): void;
        private _disposed;
        dispose(): void;
        addListener(element: HTMLElement, index: number, eventType: string, handler: any): void;
        focus(prevActiveElement?: Element): void;
        liveRegion: (isAssertive?: boolean) => IAccessibilityLiveRegion;
        lastFocusItem(): HTMLElement;
        onInitialized: (element: HTMLElement, accessibilityCompliant: boolean) => void;
        onDomUpdated: () => void;
        onCleanUp: () => void;
        protected _handlersManager: KeyDownHandlersManager;
        protected _keyDownHandler(e: KeyboardEvent): void;
    }
    export class RightPanelKeyboardHelperNative extends AccessibilityKeyboardHelperBase {
        private _tabPanel;
        controlElementClassName: string;
        private _initTimeout;
        constructor(_tabPanel: DevExpress.Analytics.Utils.TabPanel);
        _initialize(): void;
        bindHandler(el: any): void;
        initialize(): void;
        createControlElement(element: HTMLElement, index?: number): AccessibilityControlElementBase;
        itemHandleDownArrowKey(e: any, index?: any): boolean;
        itemHandleUpArrowKey(e: any, index?: any): boolean;
    }
    export interface IPopupServiceViewModel extends IViewModel {
        data: any;
        title: string;
        visible: boolean;
        disabled: boolean;
        actions: IModelAction[];
        target: any;
        viewModel: unknown;
        hide: () => void;
        onItemClick: (e: {
            itemData?: IModelAction;
        }) => void;
    }
    export class PopupService extends BaseRenderingModel<IPopupServiceViewModel> {
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<PopupService>): void;
        createViewModel(): IPopupServiceViewModel;
        onItemClick(e: {
            itemData?: IModelAction;
        }): void;
        data: any;
        title: string;
        visible: boolean;
        disabled: boolean;
        actions: IModelAction[];
        target: any;
        viewModel: unknown;
    }
    export interface IEditorAddon {
        templateName: string;
        data: IEditorAddOnViewModel[] | any;
    }
    export interface IEditorAddOnViewModel extends IViewModel {
        visible: boolean;
        hint: string;
        editorMenuButtonCss: string | {
            [key: string]: boolean;
        };
        imageTemplateName: string;
        templateName: string;
        showPopup: (data: unknown, element: HTMLElement) => void;
    }
    export function readModelActionHint(action: IModelAction): string;
    export class EditorAddOn extends BaseRenderingModel<IEditorAddOnViewModel> {
        private _popupService;
        protected _editor: DevExpress.Analytics.Widgets.Editor;
        private _imageTemplateNameOverride;
        private _modelDependenciesSubscription;
        dispose(): void;
        private _updatePopupActions;
        private _getTitles;
        private _wrapVisibleItems;
        private _wrapActionClick;
        constructor(editor: DevExpress.Analytics.Widgets.Editor, popupService: PopupService);
        private updateActions;
        private wireModelDependencies;
        protected setImageTemplateName(templateName: string): void;
        createViewModel(): IEditorAddOnViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<EditorAddOn>): void;
        showPopup(_: any, element: any): void;
        actionFilter(action: IModelAction): boolean;
        _actions: IModelAction[];
        visible: boolean;
        hint: string;
        editorMenuButtonCss: string | {
            [key: string]: boolean;
        };
        imageTemplateName: string;
        templateName: any;
    }
    export interface IDisplayedObject {
        name: string;
    }
    export interface IDesignControlsHelper extends IModel, IDisposable {
        getControls: (target: any) => IDisplayedObject[];
        allControls: IDisplayedObject[];
        getNameProperty?: (model: any) => string;
        getNamePropertyName?: (model: any) => string;
        getControlByName: (name: string) => IDisplayedObject;
    }
    export class DesignControlsHelper extends BaseEmptyModel implements IDesignControlsHelper {
        protected target: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IDisplayedObject>;
        private collectionNames?;
        private _handlers;
        private _setText;
        private _visitedCollections;
        private _subscriptions;
        getNamePropertyName(model: any): string;
        getNameProperty(model: any): any;
        getControlByName(name: string): any;
        protected _setName(value: any): void;
        protected _setDefaultText(value: any): void;
        protected _getNamePrefix(value: any): string;
        dispose(): void;
        private added;
        private deleted;
        processCollection(collection: any): void;
        _collectControls(target: any): void;
        constructor(target: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IDisplayedObject>, handlers?: Array<{
            added: (control: any) => void;
            deleted?: (control: any) => void;
        }>, collectionNames?: string[]);
        getControls(target: any): IDisplayedObject[];
        allControls: IDisplayedObject[];
    }
    export interface IGroupViewModel extends IViewModel {
        displayName: string;
        editors: (DevExpress.Analytics.Widgets.IEditorViewModel | DevExpress.Analytics.Widgets.Editor)[];
        visible: boolean;
        collapsed: boolean;
        collapsedAccessor: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        editorsCreated: boolean;
        setEditorsCreated: (value: boolean) => void;
        editorsRendered: boolean;
        resolver: CodeResolver;
    }
    export function createGroupViewModel(this: Group, viewModel: DevExpress.Analytics.Serializer.Native.IViewModel): IGroupViewModel;
    export function updateGroupViewModel(this: Group, args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<Group>): void;
    export type GroupObject = {
        [key: string]: {
            info: DevExpress.Analytics.Utils.ISerializationInfoArray;
            displayName?: () => string;
        };
    };
    interface IGroupOptions {
        name: string;
        serializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
        createEditors: (serializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray) => DevExpress.Analytics.Widgets.Editor[];
        displayName: () => string;
    }
    export class Group extends BaseRenderingModel<IGroupViewModel> {
        private _accessibilityProvider;
        createViewModel(): IGroupViewModel;
        deferredUpdateViewModel(): boolean;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<Group>): void;
        private _isVisible;
        private _editorsSubscription;
        private _createEditorsAndSubscribe;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<Group>): void;
        constructor({ name, serializationsInfo, createEditors, displayName }: IGroupOptions);
        resetEditors(): void;
        dispose(): void;
        registerAccessibilityProvider(accessibilityProvider: IPropertiesAccessibilityProvider): void;
        displayName: () => string;
        editors: DevExpress.Analytics.Widgets.Editor[];
        resolver: CodeResolver;
        context: any;
        recreate: () => void;
        collapsed: boolean;
        visible: boolean;
        editorsCreated: boolean;
        editorsRendered: boolean;
        _name: string;
    }
    export {};
    export interface IControlPropertiesViewModel extends IObjectPropertiesViewModel {
        focusedItem: IControlPropertiesModel;
        focusedItemChanged: (event: DevExpress.ui.dxSelectBox.ValueChangedEvent) => void;
        focusedImageClassName: string;
        actionsGroupTitle: string;
        displayExpr: (value: any) => string;
        groups: IGroupViewModel[];
        editorsRendered: boolean;
        isSortingByGroups: boolean;
        setSortingByGroups: (value: boolean) => void;
        isSearching: boolean;
        allEditorsCreated: boolean;
        setAllEditorsCreated: (value: boolean) => void;
        textToSearch: string;
        textToSearchChanged: (event: DevExpress.ui.dxTextBox.ValueChangedEvent) => void;
        popularPropertiesCollapsed: boolean;
        popularPropertiesCollapsedAccessor: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        searchBox: (element: HTMLElement) => void;
        searchPlaceholder: () => string;
        switchSearchBox: () => void;
        allEditors: DevExpress.Analytics.Widgets.MixedEditorType[];
        popupService: IPopupServiceViewModel;
        createEditorAddOn: (editor: DevExpress.Analytics.Widgets.IEditorViewModel) => IEditorAddon;
        createEditorDescriptionAddOn: (editor: DevExpress.Analytics.Widgets.IEditorViewModel) => IEditorAddon;
        popularProperties: DevExpress.Analytics.Widgets.IObjectPropertiesViewModel;
    }
    export function createControlPropertiesViewModel(this: ControlProperties, viewModel: DevExpress.Analytics.Widgets.IObjectPropertiesViewModel): IControlPropertiesViewModel;
    export function updateControlPropertiesViewModel(this: ControlProperties, args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ControlProperties>): void;
    export interface IControlPropertiesOptions {
        editorsInfo?: {
            groups?: GroupObject;
            editors?: DevExpress.Analytics.Utils.ISerializationInfoArray;
        };
        useAddons: boolean;
        useLocalizableDescriptions: boolean;
        rootContext: DesignerRootModel;
    }
    export class ControlProperties extends ObjectProperties<IControlPropertiesViewModel> {
        _onFocusedItemChanged: (value: IControlPropertiesModel) => void;
        createViewModel(): IControlPropertiesViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ControlProperties>): void;
        _sortEditors(editors: DevExpress.Analytics.Widgets.MixedEditorType[]): DevExpress.Analytics.Widgets.MixedEditorType[];
        protected _update(target: any, editorsInfo: any, recreateEditors: any): void;
        cleanEditors(): void;
        dispose(): void;
        createGroups(groups: GroupObject): void;
        registerAccessibilityProvider(accessibilityProvider: IPropertiesAccessibilityProvider): void;
        private _textToSearchTimeout;
        private _firstRendered;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ControlProperties>): void;
        constructor(target: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IControlPropertiesModel>, { editorsInfo, useAddons, useLocalizableDescriptions, rootContext }: IControlPropertiesOptions);
        focusedItem: IControlPropertiesModel;
        focusedImageClassName: string;
        get actionsGroupTitle(): string;
        displayExpr: (value: any) => string;
        groups: Group[];
        editorsRendered: boolean;
        isSortingByGroups: boolean;
        isSearching: boolean;
        allEditorsCreated: boolean;
        textToSearch: string;
        popularPropertiesCollapsed: boolean;
        _editors: DevExpress.Analytics.Widgets.Editor[];
        _searchBox: DevExpress.ui.dxTextBox;
        searchBox(element: HTMLElement): void;
        searchPlaceholder: () => string;
        switchSearchBox: () => void;
    }
    export interface IActionsProvider {
        getActions: (context: any) => BaseAction[];
    }
    type ContextAction = DevExpress.Analytics.Utils.IAction | IGroupedItem<DevExpress.Analytics.Utils.IAction>;
    export interface IContextMenuProviderOptions {
        actions?: DevExpress.Analytics.Serializer.Native.IValueAccessor<ContextAction[]>;
        target?: string;
        getClickActionParams?: () => any;
        contextMenusEnabled: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        fullScreen?: IGlobalSubscribableValue<boolean>;
    }
    export interface IContextMenuProviderViewModel extends IViewModel {
        dataSource: ContextAction[];
        target: string;
        itemTemplate: (itemData: any, index: any, element: any) => void | string;
        onItemClick: (e: any) => void;
        cssClass: string;
        hideOnOutsideClick: boolean;
        disabled: boolean;
        onInitialized: (e: any) => void;
        onOptionChanged: (e: any) => void;
    }
    export class ContextMenuProvider extends BaseRenderingModel<IContextMenuProviderViewModel> {
        constructor({ actions, target, getClickActionParams, contextMenusEnabled, fullScreen }: IContextMenuProviderOptions);
        createViewModel(): IContextMenuProviderViewModel;
        hide(): void;
        dispose(): void;
        getPopupContainer(containerSelector: string): Element | undefined;
        dataSource: ContextAction[];
        target: string;
        _menuElement: HTMLElement;
        itemTemplate: (itemData: any, index: any, element: any) => void | string;
        onItemClick: (e: any) => void;
        cssClass: string;
        hideOnOutsideClick: boolean;
        disabled: boolean;
        component: any;
        overlayContainerClass: string;
        onInitialized: (e: any) => void;
        onOptionChanged: (e: any) => void;
    }
    export {};
    export interface IDesignerContext {
        model: DevExpress.Analytics.Serializer.Native.IValueAccessor<unknown>;
        surface?: DevExpress.Analytics.Serializer.Native.IValueAccessor<unknown>;
        undoEngine?: DevExpress.Analytics.Serializer.Native.IValueAccessor<UndoEngine>;
    }
    export class DesignerContextGeneratorInternal<T extends IDesignerContext> {
        private _context;
        private _rtl?;
        constructor(_context: T, _rtl?: boolean);
        addUndoEngine(undoEngine: DevExpress.Analytics.Serializer.Native.IValueAccessor<UndoEngine>): DesignerContextGeneratorInternal<IDesignerContext>;
        addSurface(surface: DevExpress.Analytics.Serializer.Native.IValueAccessor<unknown>): DesignerContextGeneratorInternal<IDesignerContext>;
        getContext(): IDesignerContext;
    }
    export class DesignerContextGenerator<T extends IDesignerContext> {
        private _rtl?;
        constructor(_rtl?: boolean);
        addModel(model: object): DesignerContextGeneratorInternal<T>;
    }
    export interface IDesingerGeneratorSettings {
        generate(): any;
    }
    export interface IResizeHandler {
        starting: (event: any, element: any) => void;
        resizing?: (diff: any) => void;
        stopped: () => void;
        disabled?: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        snapHelper?: SnapLinesHelper;
        started?: boolean;
    }
    export class ResizeSettings extends Disposable implements IDesingerGeneratorSettings {
        private handler;
        setHandler(newVal: IResizeHandler): void;
        generate(): object;
    }
    export class ContextActionsSettings extends Disposable implements IDesingerGeneratorSettings {
        private _actionProviders;
        private _actionUndoEngineWrappingFunction;
        private _collectActions;
        get actionProviders(): IActionsProvider[];
        setActionProviders(val: IActionsProvider[]): void;
        actions: DevExpress.Analytics.Serializer.Native.IValueAccessor<IAction[]>;
        groupActions: DevExpress.Analytics.Serializer.Native.IValueAccessor<IGroupedItem<IAction>[]>;
        createDefaultActions(editableObj: DevExpress.Analytics.Serializer.Native.IValueAccessor<IControlPropertiesModel>, undoEngine: () => DevExpress.Analytics.Utils.UndoEngine): void;
        createDefaultGroupAction(editableObj: DevExpress.Analytics.Serializer.Native.IValueAccessor<IControlPropertiesModel>, undoEngine: () => DevExpress.Analytics.Utils.UndoEngine): void;
        createDefaultContextMenuActions(editableObj: DevExpress.Analytics.Serializer.Native.IValueAccessor<IControlPropertiesModel>, undoEngine: () => DevExpress.Analytics.Utils.UndoEngine): void;
        generate(): object;
        generateContextMenu(model: DesignerRootModel): {
            contextMenu: ContextMenuProvider;
        };
    }
    export class DragDropSettings extends Disposable implements IDesingerGeneratorSettings {
        private _model;
        private _dragHelperContent;
        private _dragDropStarted;
        get dragHelperContent(): DragHelperContent;
        setDragHelperContent(val: DragHelperContent): void;
        get dragDropStarted(): boolean | IGlobalSubscribableValue<boolean>;
        setDragDropStarted(val: boolean | IGlobalSubscribableValue<boolean>): void;
        addDragDropHandler(propertyName: string, handler: DragDropHandler): void;
        generate(): object;
    }
    export class ControlsHelperSettings extends Disposable implements IDesingerGeneratorSettings {
        private _selection;
        private _context;
        private _model;
        private controlsHelper;
        constructor(_selection: SurfaceSelection, _context: IDesignerContext);
        generate(): object;
        addControlsHelper(helper?: IDesignControlsHelper): ControlsHelperSettings;
        addControlsStore(store?: ControlsStore): ControlsHelperSettings;
    }
    export class MenuSettings extends Disposable implements IDesingerGeneratorSettings {
        generate(): object;
        toggleAppMenu: () => void;
        stopPropagation: boolean;
        getMenuPopupContainer: (el: HTMLElement) => IJQueryWrapper;
        getMenuPopupTarget: (el: HTMLElement) => IJQueryWrapper;
        appMenuVisible: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
    }
    export class SelectionSettings extends Disposable implements IDesingerGeneratorSettings {
        private _selection;
        private _snapHelper;
        private _dragDropSettings;
        private _resizeSettings;
        dispose(): void;
        get selection(): SurfaceSelection;
        setSelection(val: SurfaceSelection): void;
        get snapHelper(): SnapLinesHelper;
        setSnapHelper(val: SnapLinesHelper): void;
        editableObject: DevExpress.Analytics.Serializer.Native.IValueAccessor<IControlPropertiesModel>;
        get dragDropStarted(): boolean | IGlobalSubscribableValue<boolean>;
        addDragDrop(func: (settings: DragDropSettings) => void): void;
        addResize(func: (settings: ResizeSettings) => void): void;
        generate(): object;
    }
    export class CommonDesignerGenerator<T extends DesignerRootModel = DesignerRootModel> {
        private _context?;
        private _rtl?;
        protected designerModel: T;
        private _selectionSettings;
        private _createPopularProperties;
        protected get rtl(): boolean;
        protected setRtl(newVal: boolean): void;
        constructor(_context?: IDesignerContext, _rtl?: boolean, rootModel?: T);
        addDisposable(...disposables: Array<DevExpress.Analytics.Utils.DisposableType | DevExpress.Analytics.Utils.DisposeFunctionType>): void;
        initializeContext(context: IDesignerContext): this;
        addElement<K extends keyof T & string>(propertyName: K, elementFunc: () => T[K]): this;
        mapOnContext(): this;
        protected get context(): IDesignerContext;
        addSelection(func: (settings: SelectionSettings) => void): this;
        private _installDragDropStarted;
        private _installEditableObject;
        addPropertyGrid(propertyGrid?: () => DevExpress.Analytics.Widgets.ObjectProperties, propertyName?: string): this;
        addContextMenu(contextMenu: ContextMenuProvider): void;
        addControlProperties(editors: DevExpress.Analytics.Utils.ISerializationInfoArray, groups: GroupObject, accessibilityProvider?: IPropertiesAccessibilityProvider): this;
        createControlProperties(editors: DevExpress.Analytics.Utils.ISerializationInfoArray, groups: GroupObject, accessibilityProvider?: IPropertiesAccessibilityProvider): ControlProperties;
        addPopularProperties(controlsFactory: DevExpress.Analytics.Utils.ControlsFactory, accessibilityProvider?: IPropertiesAccessibilityProvider): this;
        addToolboxItems(items?: () => DevExpress.Analytics.Utils.ToolboxItem[]): this;
        addGroupedToolboxItems(): this;
        addTabPanel(panel?: () => DevExpress.Analytics.Utils.TabPanel, addTabInfo?: () => DevExpress.Analytics.Utils.TabInfo[]): this;
        addIsLoading(isLoadingFunc?: () => boolean): this;
        addControlsHelper(func: (settings: ControlsHelperSettings) => void): this;
        addMenu(func: (settings: MenuSettings) => void): this;
        addContextActions(func: (contextActions: ContextActionsSettings) => void): this;
        private _installContextActions;
        addParts(func?: (parts: any) => IDesignerPart[], useDefaults?: boolean): this;
        getModel(): T;
        addActionList(actionListsFunc?: () => ActionLists): this;
    }
    /// <reference types="jquery" />
    export interface IAjaxSetup {
        ajaxSettings: JQueryAjaxSettings;
        sendRequest: (settings: JQueryAjaxSettings) => DxPromise<any>;
    }
    export interface IRequestManagerSettings {
        headers?: {
            [key: string]: any;
        };
        data?: {};
        type?: string;
        url?: string;
        abortController?: AbortController;
        beforeSend?: (settings: RequestInit) => void | Promise<void>;
    }
    export interface IRequestManager<T = IRequestManagerSettings> {
        sendRequest: (settings: T) => DxPromise<any>;
        useFetch?: boolean;
    }
    export class FetchRequestManager implements IRequestManager {
        getFetchSettings: () => IRequestManagerSettings;
        getRequestBody: (data: any) => any;
        prepareRequestArgs: (args: any, encode: boolean, stringify: boolean) => any;
        constructor(fetchSettingsFn: () => IRequestManagerSettings, getRequestBodyFn: (data: any) => any, prepareRequestArgsFn: (args: any, encode: boolean, stringify: boolean) => any);
        sendRequest(settings: IRequestManagerSettings): DxPromise<any>;
        _executeRequest: (method: string, url: string, body: FormData, params?: Object, abortControler?: AbortController) => DxPromise<any>;
        _fetch: (method: string, url: string, body: any, params?: any, abortControler?: AbortController) => Promise<Response>;
        _prepareParams(settings: IRequestManagerSettings): {
            method: string;
            preparedUrl: string;
            body: FormData;
            params: {};
        };
        useFetch: boolean;
    }
    export interface IFetchSetup {
        fetchSettings: IRequestManagerSettings;
    }
    export function isDefined(object: any): boolean;
    /// <reference types="jquery" />
    /// <reference types="jquery" />
    /// <reference types="jquery" />
    export const jqueryStatic: JQueryStatic;
    export function createJQueryElement(html: string, options?: Object): JQuery;
    export function createJQueryElement(selector: string, context?: Element | Document | JQuery): JQuery;
    export function createJQueryElement(element: Document): JQuery<Document>;
    export function createJQueryElement(element: Window): JQuery<Window>;
    export function createJQueryElement(element: Node | ArrayLike<Node>, options?: Object): JQuery;
    export function createJQueryElement(callback: (jquery: JQueryStatic) => void): JQuery;
    export const createJQueryCallbacks: () => JQuery.Callbacks<Function>;
    export const $promiseAdapter: <T>(promise: JQuery.Promise<T, any, any> | Promise<T>) => Promise<T>;
    export const $jqueryPromiseAdapter: <T>(promise: DxPromise<T>) => JQueryPromise<T>;
    export const $wrap: (element: JQuery | Element | HTMLElement) => JQuery;
    export const wrapPublicElement: (element: HTMLElement) => DevExpress.core.DxElement;
    export const wrapInner: (element: HTMLElement | Element, wrappingElement: HTMLElement | Element) => JQuery<HTMLElement>;
    export const accessJQueryData: (element: HTMLElement, key: string, value?: any) => any;
    /// <reference types="jquery" />
    export let ajax: {
        (url: string, settings?: JQuery.AjaxSettings<any>): JQuery.jqXHR<any>;
        (settings?: JQuery.AjaxSettings<any>): JQuery.jqXHR<any>;
    };
    export const _setAjax: (func: typeof ajax) => void;
    export const _resetAjax: () => void;
    export class AjaxRequestManager implements IRequestManager<JQueryAjaxSettings> {
        getAjaxSettings: () => JQueryAjaxSettings;
        getRequestBody: (data: any) => any;
        constructor(ajaxSttingsFn: () => JQueryAjaxSettings, getRequestBodyFn: (data: any) => any);
        sendRequest(settings: JQueryAjaxSettings): DxPromise<any>;
        _prepareRequestSettings(settings: JQueryAjaxSettings): JQueryAjaxSettings;
    }
    export type SizeFactorType = "xl" | "lg" | "md" | "sm" | "xs";
    export function getSizeFactor(width: any): SizeFactorType;
    interface IStaticContext {
        _static: {
            searchPlaceholder: () => string;
            selectPlaceholder: () => string;
            noDataText: () => string;
            ajaxSetup: IAjaxSetup;
            [key: string]: unknown;
        };
    }
    export type StaticContextBag = IStaticContext & {
        [key: string]: unknown;
    };
    export interface IStaticContextTarget {
        dx: StaticContextBag;
        getLocalization: (text: string, id?: string) => string;
        getPopupContainer: (element: HTMLElement, selector?: string) => Element;
        calculateWithZoomFactor: (value: number) => number;
        containerClass: string;
        surfaceClass: (elem: HTMLElement) => string;
        partData: (part: IDesignerPart) => unknown;
    }
    export const staticContext: StaticContextBag;
    export const _defaultStaticContext: DevExpress.Analytics.Internal.IGlobalSubscribableValue<Record<string, unknown>>;
    export function appendStaticContextToRootViewModel(root: Partial<IStaticContextTarget>, dx?: StaticContextBag, className?: string): void;
    export {};
    export function dxtTemplate(): any;
    export const dxversions: {
        analytics: string;
        devextreme: any;
    };
    export let DEBUG: boolean;
    export function DebugMode(value: boolean): void;
    export const NotifyType: {
        info: string;
        warning: string;
        error: string;
        success: string;
    };
    export function NotifyAboutWarning(msg: any, showForUser?: boolean): void;
    export function getErrorMessage(deferredResult: any): any;
    export let ShowMessage: (msg: string, type?: string, displayTime?: number, debugInfo?: string, contentTemplate?: any, containerElement?: Element) => void;
    export const _setShowMessageFunc: (func: any) => any;
    export const _resetShowMessageFunc: () => (msg: string, type?: string, displayTime?: number, debugInfo?: string, contentTemplate?: any, containerElement?: Element) => void;
    export const _muteWarnings: () => boolean;
    export const _unmuteWarnings: () => boolean;
    export const _addErrorPrefix = true;
    export function _processError(errorThrown: string, deferred: DxDeferred<any>, jqXHR: any, textStatus: any, processErrorCallback?: (message: string, jqXHR: any, textStatus: any) => void): void;
    export const _errorProcessor: {
        handlers: any[];
        call: (e: any) => void;
    };
    export function processErrorEvent(func: any): DevExpress.Analytics.Utils.IDisposable;
    export type DxXHR<T = unknown> = XMLHttpRequest & {
        responseJSON?: ApiResponse<T>;
    };
    type ApiResponse<T> = {
        success: boolean;
        result: T & {
            faultMessage?: string;
        };
        error: string | null;
    };
    export interface IAjaxSettings<T = unknown> {
        uri: string;
        action?: string;
        arg?: string;
        processErrorCallback?: (message: string, jqXHR: DxXHR, textStatus: string) => void;
        ignoreError?: () => boolean;
        customOptions?: unknown;
        isError?: (data: ApiResponse<T>) => boolean;
        getErrorMessage?: (jqXHR: DxXHR) => string;
        method?: "POST" | "GET";
    }
    type SendRequestFunc<T = any> = (uri: IAjaxSettings["uri"], action?: IAjaxSettings["action"], arg?: IAjaxSettings["arg"], processErrorCallback?: IAjaxSettings["processErrorCallback"], ignoreError?: IAjaxSettings["ignoreError"], customOptions?: IAjaxSettings["customOptions"], isError?: IAjaxSettings["isError"], getErrorMessage?: IAjaxSettings["getErrorMessage"], method?: IAjaxSettings["method"]) => DxPromise<T>;
    export function _sendRequestWithOptions(options: IAjaxSettings): DxPromise<any>;
    export type SendRequest<T = any> = ((options: IAjaxSettings) => DxPromise<T>) & SendRequestFunc<T>;
    export function setAjax(newFunc: SendRequest | ((...args: any[]) => DxPromise<any>)): void;
    export let sendRequest: SendRequest;
    export {};
    export const StringId: {
        MasterDetailRelationsEditor: string;
        DataAccessBtnOK: string;
        DataAccessBtnCancel: string;
        DataSourceWizardTitle: string;
        WizardPageConfigureQuery: string;
    };
    /// <reference types="jquery" />
    /// <reference types="jquery" />
    export interface IDesignerRootViewModel extends IViewModel<DesignerRootModel>, IStaticContextTarget {
        model: DevExpress.Analytics.Serializer.Native.IModel;
        surface: DevExpress.Analytics.Serializer.Native.IModel;
        undoEngine: DevExpress.Analytics.Utils.UndoEngine;
        editableObject: IControlPropertiesModel;
        isLoading: boolean;
        designMode: boolean;
        surfaceSize: number;
        popularVisible: boolean;
        groupActionsVisible: boolean;
        ContextMenusEnabled: boolean;
        contextActions: DevExpress.Analytics.Utils.IActionViewModel[];
        contextGroupActions: IGroupedItem<DevExpress.Analytics.Utils.IActionViewModel>[];
        dragDropStarted: boolean;
        appMenuVisible: boolean;
        displayNameProvider: DevExpress.Analytics.Utils.IDisplayNameProvider;
        dataBindingsProvider: DevExpress.Analytics.Utils.IItemsProvider;
        addOns: IDesignerPart[];
        selection: SurfaceSelection;
        snapHelper: ISnapLinesHelperViewModel;
        dragHandler: SelectionDragDropHandler;
        toolboxDragHandler: ToolboxDragDropHandler;
        resizeHandler: IResizeHandler;
        dragHelperContent: DragHelperContent;
        inlineTextEdit: IInlineTextEditViewModel;
        controlsStore: IControlsStoreViewModel;
        propertyGrid: IControlPropertiesViewModel;
        actionLists: IActionListBaseViewModel;
        toolboxItems: DevExpress.Analytics.Utils.IToolboxItemViewModel[];
        groupedToolboxItems: IGroupedItem<DevExpress.Analytics.Utils.IToolboxItemViewModel>[];
        tabPanel: DevExpress.Analytics.Utils.ITabPanelViewModel;
        parts: IDesignerPart[];
        stopPropagation: boolean;
        contextMenu: unknown;
        setMenuElement: (element: HTMLElement) => void;
        rtl: boolean;
        rootStyle: string;
        accessibilityCompliant: boolean;
        toggleAppMenu: () => void;
        onAppMenuHiding: () => void;
        hideContextMenu: () => void;
        actionsGroupTitle: () => string;
        getMenuPopupContainer: (el: HTMLElement) => JQuery;
        getMenuPopupTarget: (el: HTMLElement) => JQuery;
    }
    export type DesignerRootPublishers<TViewModel> = {
        [K in keyof TViewModel]?: () => TViewModel[K];
    };
    export class DesignerRootModel<TViewModel extends IDesignerRootViewModel = IDesignerRootViewModel> extends BaseRenderingModel<TViewModel> implements IStaticContextTarget {
        deferredUpdateViewModel(): boolean;
        model: DevExpress.Analytics.Serializer.Native.IModel;
        surface: DevExpress.Analytics.Serializer.Native.IModel;
        undoEngine: DevExpress.Analytics.Utils.UndoEngine;
        editableObject: IControlPropertiesModel;
        dragDropStarted: boolean;
        contextActions: DevExpress.Analytics.Utils.IAction[];
        contextGroupActions: IGroupedItem<DevExpress.Analytics.Utils.IAction>[];
        rtl: boolean;
        isLoading: boolean;
        designMode: boolean;
        surfaceSize: number;
        popularVisible: boolean;
        groupActionsVisible: boolean;
        appMenuVisible: boolean;
        ContextMenusEnabled: boolean;
        accessibilityCompliant: boolean;
        rootStyle: string;
        selection: SurfaceSelection;
        snapHelper: SnapLinesHelper;
        dragHelperContent: DragHelperContent;
        dragHandler: SelectionDragDropHandler;
        toolboxDragHandler: ToolboxDragDropHandler;
        resizeHandler: IResizeHandler;
        inlineTextEdit: InlineTextEdit;
        controlsStore: ControlsStore;
        controlsHelper: DesignControlsHelper;
        actionLists: ActionLists;
        tabPanel: DevExpress.Analytics.Utils.TabPanel;
        propertyGrid: ControlProperties;
        popularProperties: DevExpress.Analytics.Widgets.ObjectProperties;
        displayNameProvider?: DevExpress.Analytics.Utils.IDisplayNameProvider;
        dataBindingsProvider?: DevExpress.Analytics.Utils.IItemsProvider;
        aiExpressionGenerator?: DevExpress.Analytics.Widgets.AIExpressionGenerator;
        toolboxItems: DevExpress.Analytics.Utils.ToolboxItem[];
        groupedToolboxItems: IGroupedItem<DevExpress.Analytics.Utils.ToolboxItem>[];
        parts: IDesignerPart[];
        addOns: IDesignerPart[];
        contextActionProviders: IActionsProvider[];
        contextMenus: ContextMenuProvider[];
        stopPropagation: boolean;
        contextMenu: unknown;
        setMenuElement: (element: HTMLElement) => void;
        toggleAppMenu: () => void;
        hideContextMenu: () => void;
        actionsGroupTitle: () => string;
        getMenuPopupContainer: (el: HTMLElement) => JQuery;
        getMenuPopupTarget: (el: HTMLElement) => JQuery;
        updateFont: (values: {
            [key: string]: string;
        }) => void;
        sortFont: () => void;
        dx: StaticContextBag;
        getLocalization: (text: string, id?: string) => string;
        getPopupContainer: (element: HTMLElement, selector?: string) => Element;
        calculateWithZoomFactor: (value: number) => number;
        containerClass: string;
        surfaceClass: (elem: HTMLElement) => string;
        partData: (part: IDesignerPart) => unknown;
        protected publishers(): DesignerRootPublishers<TViewModel>;
        private __publishers;
        createViewModel(): TViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<DesignerRootModel<TViewModel>>): void;
        private readActionViewModels;
        dispose(): void;
    }
    export type IDesignerModel = Partial<DesignerRootModel>;
    export function copyProperties(from: object, to: object): void;
    export interface IGroupedItem<T> {
        group: string;
        items: T[];
    }
    export function collectGroupsFromFlatList<T>(list: T[], getGroupId: (item: T) => string): IGroupedItem<T>[];
    export function compareObjects(a: any, b: any): boolean;
    export function getFullPath(path: string, dataMember: string): string;
    export function loadTemplates(): DevExpress.Analytics.Internal.DxPromise<any[]>;
    export interface INamedValue {
        displayName: string;
        value: any;
    }
    export function cutRefs(model: any): any;
    export const DesignerBaseElements: {
        MenuButton: string;
        Toolbar: string;
        Toolbox: string;
        GroupedToolbox: string;
        Surface: string;
        RightPanel: string;
    };
    export function generateDefaultParts(model: DesignerRootModel): IDesignerPart[];
    export function createActionWrappingFunction(wrapperName: string, func: (model: any, originalHandler: (model?: any) => any) => any): (actions: DevExpress.Analytics.Utils.IAction[]) => void;
    export function localizeNoneString(noneValue: any): any;
    export function checkModelReady(model: Partial<DevExpress.Analytics.Utils.IModelReady>): boolean;
    export function guid(): string;
    export interface IDisposableActionsProvider extends IActionsProvider, IDisposable {
    }
    export class BaseActionsProvider extends Disposable implements IDisposableActionsProvider {
        actions: BaseAction[];
        initActions(actions: DevExpress.Analytics.Utils.IAction[]): void;
        getActions(context: any): BaseAction[];
        condition(context: any): boolean;
    }
    interface IDraggable {
        start: (event: MouseEvent, uiElement?: any) => void;
        stop: (event: any, uiElement: any) => void;
        drag: (event: MouseEvent, element: Element, boundsDiff?: DevExpress.Analytics.Elements.IArea) => void;
        containment: any;
        helper: any;
        initDrag: any;
        boundary: {
            left: number;
            right: number;
            top: number;
            bottom: number;
        };
        disabled: () => boolean;
    }
    export class Draggable extends Disposable {
        private _element;
        private _options;
        static inProcess: boolean;
        private _bodyEvents;
        private _windowEvents;
        private _originalDragStartCoordinates;
        private _originalElementPosition;
        private _startRect;
        private _dragInitialized;
        private _scrollableContainer;
        private readonly _draggableElementClass;
        private readonly _minDragDistance;
        private _initScrollContainer;
        private _initDrag;
        private _addClassToElement;
        private _calculateElementPosition;
        private _mouseMove;
        private shouldStartDrag;
        private _mouseUp;
        private _ghostContainer;
        private _mouseDown;
        private _canDrag;
        private _startsInsideFormField;
        constructor(_element: any, _options: IDraggable);
    }
    export {};
    interface ISelectableOptions {
        filter: string;
        distance: number;
        selecting: (event: MouseEvent, element: Element) => void;
        start: (event: MouseEvent) => void;
        stop: () => void;
        unselecting: (event: MouseEvent, element: Element) => void;
        disabled: boolean;
        zoom: number;
    }
    export class SelectableElement extends Disposable {
        private _element;
        private _options;
        updateSelection(currentRect: DevExpress.Analytics.Elements.IArea, event: MouseEvent): void;
        constructor(_element: Element, _options: ISelectableOptions);
        bounds: DevExpress.Analytics.Elements.IArea;
        isSelected: boolean;
    }
    export class Selectable extends Disposable {
        private _element;
        private _options;
        static inProcess: boolean;
        static disabled: boolean;
        private _elements;
        private _$window;
        private _$selectionContent;
        private _bodyEvents;
        private _clearElements;
        private _collectElements;
        private _startRect;
        readonly _minSelectDistance = 2;
        private _updateSelectionContent;
        private _initStartRect;
        private _mouseMove;
        private shouldStartSelect;
        private _mouseUp;
        private _mouseDown;
        constructor(_element: Element, _options: ISelectableOptions);
    }
    export {};
    export function initializeMutationObserver(element: HTMLElement, mutationObserverArgs: IMutationObserverArgs, accessibilityCompliant: boolean): () => void;
    export const cssTransform: string[];
    export function updateZoomBinding(element: HTMLElement, value: number): void;
    export function setKoValueStorageFactory(): void;
    export function subscribeKoBindingEvent(element: Node, eventName: "childrenComplete" | "descendantsComplete", callback: () => void): {
        dispose: () => void;
    };
    export function overrideKoBindingsStringParser(parse: (bindingsString: string, bindingContext: unknown, node: Node, options: unknown, fallback: () => unknown) => unknown): void;
    export function overrideKoTemplateSourceFactory(make: (template: unknown, doc: Document, fallback: () => unknown) => unknown): void;
    export class KoEngine extends BaseRenderingEngine {
        addDisposeCallback(element: Node, disposeCallback: () => void): void;
        removeDisposeCallback(element: Node, disposeCallback: () => void): void;
        contextFor(element: Element): ko.BindingContext<any>;
        dataFor<T = unknown>(element: Element): T;
        hasBindings(element: Element): boolean;
        applyBindings(value: unknown, element: Element): void;
        applyBindingsToDescendants(value: unknown, element: Element): void;
        renderTemplate(templateName: string, context: unknown, element: Element): void;
        cleanNode(element: Element): void;
    }
    export function registerKoBinding(bindingName: string, handler: ko.BindingHandler<any>): void;
    export function registerKoComponent(componentName: string, config: ko.components.Config): void;
    export function getKoBinding(bindingName: string): ko.BindingHandler<any>;
    export function allowVirtualKoBinding(bindingName: string): void;
    export function useKoIntegration(): void;
    export interface IAILoadingPanelOptions extends Omit<DevExpress.ui.dxLoadPanel.Properties, "visible"> {
        visible: DevExpress.Analytics.Serializer.Native.MaybeAccessor<boolean>;
        showPane?: boolean;
        text?: string;
        cancelButton?: DevExpress.ui.dxButton.Properties;
    }
    export {};
    export class ControlElementWithParentHighlight extends AccessibilityControlElementBase {
        element: HTMLElement;
        protected _parentElement: Element;
        protected _borderCssClassName: string[];
        dispose(): void;
        toolbarItemHandleFocus: () => void;
        toolbarItemHandleBlur: () => void;
        constructor(element: HTMLElement, _parentElement: Element);
    }
    export class KeyboardHelperWithArrowButtonBase extends AccessibilityKeyboardHelperBase {
        resetTabIndexes(): void;
        initialize(): void;
        changeFocus(index: number, roundTrip?: boolean): number;
        startIndex: number;
    }
    export class ListKeyboardHelper extends KeyboardHelperWithArrowButtonBase {
        controlElementClassName: string;
        createControlElement(element: HTMLElement, index?: number): AccessibilityControlElementBase;
        itemHandleUpArrowKey(e: any, index?: any): boolean;
        itemHandleDownArrowKey(e: any, index?: any): boolean;
    }
    export const generateIconTemplate: (iconClass: string) => {
        render: (options: any) => void;
    };
    export const editor_template: {
        render: (options: any) => void;
    };
    export class AccordionKeyboardHelper extends AccessibilityKeyboardHelperBase {
        private _editorViewModelsAccessor;
        private _onToggleCollapsed;
        controlElementClassName: string;
        editorId: string;
        constructor(_editorViewModelsAccessor: () => DevExpress.Analytics.Widgets.ICollapsedViewModel, _onToggleCollapsed?: () => void, editorId?: string);
        private _collapseItem;
        itemHandleEnterKey(e: any, index?: any): boolean;
        itemHandleSpaceKey(e: any, index?: any): boolean;
        clickHandler(e: any, index: any): void;
    }
    export class PropertyGridKeyboardHelper extends AccessibilityKeyboardHelperBase {
        private _editorsViewModelsAccessor;
        controlElementClassName: string;
        focusFirstFocusableDescendant: boolean;
        private _complexEditorMap;
        private _triggersParentToChildMap;
        constructor(_editorsViewModelsAccessor: () => DevExpress.Analytics.Widgets.IEditorViewModel[]);
        private _getElementsCount;
        private _defferedInit;
        private _getComplexEditors;
        private _getComplexEditorsHierarchy;
        private _filterPredicate;
        initialize(): void;
        itemHandleUpArrowKey(e: any, index?: any): boolean;
        itemHandleDownArrowKey(e: any, index?: any): boolean;
        handleEscKey(e: any): any;
    }
    export interface IJSDesignerBindingCommonOptions {
        callbacks?: {};
        requestOptions?: {
            host?: string;
            getLocalizationAction?: string;
        };
        developmentMode?: boolean;
    }
    export class RequestHelper {
        static generateUri(host: string, uri: string): string;
    }
    export const showTroubleshootingMessage: () => void;
    export const assignTroubleshootingPage: (element: Element | IJQueryWrapper) => void;
    export const troubleshootingPageWrapper: (target: () => any, showErrorPage: boolean, element: Element | IJQueryWrapper) => any;
    export const getTroubleshootingPage: () => string;
    export class JSDesignerBindingCommon<TSender, TOptions extends IJSDesignerBindingCommonOptions> extends Disposable {
        protected _options: TOptions;
        protected _customEventRaiser?: (eventName: string, args?: any) => void;
        sender: TSender;
        protected developmentMode: boolean;
        dispose(): void;
        protected _fireEvent(eventName: string, args?: unknown): void;
        private _warnForIncorrectCallbackName;
        protected _checkCallbackName(availableEvents: any[]): void;
        protected _getServerActionUrl(host: string, uri: string): string;
        protected _generateCallbackDictionary(eventsArray: any[], prefix?: string): any;
        protected _templateHtml: string;
        protected _getLocalizationRequest(): DxPromise<{
            messages: any;
        }>;
        protected _createDisposeFunction(element: HTMLElement): void;
        static convertCallbackArrayToDictionary(callbackArray: any[]): {};
        constructor(_options: TOptions, _customEventRaiser?: (eventName: string, args?: any) => void);
    }
    export class DxAnalyticsComponentCommon<TOptions extends IJSDesignerBindingCommonOptions> {
        private _element;
        private _options;
        constructor(_element: HTMLElement, _options: TOptions);
        getBindingName(): string;
        render(): void;
        dispose(): void;
    }
    export interface IWizardDragDropHandlerOptions {
        dragHelperContent: DragHelperContent;
        addHandler: (dropTarget: any, item: any, position?: {
            left: number;
            top: number;
        }) => void;
        parent: string;
        containment: string;
        target?: string;
    }
    export class WizardDragDropHandler extends DragDropHandler {
        protected _dropTarget: any;
        protected _addHandler: any;
        protected _target: any;
        constructor(options: IWizardDragDropHandlerOptions);
        helper(draggable: any, event: any): DevExpress.Analytics.Internal.IJQueryWrapper;
        doStopDrag(uiElement: any, _: any): void;
        drag(event: MouseEvent, ui: any): void;
    }
    export type DimensionNotationsModelOptions = {
        enabled: () => boolean;
        surface: () => {
            measureUnit: MeasureUnit;
            zoom: number;
        };
        isVerticalAxisVisible: (controlModel: any) => boolean;
        isHorizontalAxisVisible: (controlModel: any) => boolean;
        isLocatedInsideContainer: (controlModel: any) => boolean;
    };
    export interface IDimensionNotationsViewModel extends IViewModel {
        width: string;
        height: string;
        isHAxisVisible: boolean;
        isVAxisVisible: boolean;
        isLocatedInsideContainer: boolean;
    }
    export class DimensionNotationsModel extends BaseRenderingModel<IDimensionNotationsViewModel> {
        private _options;
        private cleanUp;
        private initialWidth;
        private initialHeight;
        private measureUnit;
        private zoom;
        private width;
        private height;
        private isHAxisVisible;
        private isVAxisVisible;
        private isLocatedInsideContainer;
        constructor(_options: DimensionNotationsModelOptions);
        deferredUpdateViewModel(): boolean;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<DimensionNotationsModel>): void;
        createViewModel(): IDimensionNotationsViewModel;
        private renderTemplate;
        private getFormattedString;
        private setSize;
        start(container: HTMLElement): void;
        stop(): void;
        updateSize(boundsDiff: DevExpress.Analytics.Elements.IArea): void;
    }
    export function IsDataAccessExpression(type: string): boolean;
    export const editorTypeMapper: {
        [key: string]: DevExpress.Analytics.Utils.IEditorInfo;
    };
    export function getEditorType(typeString: string): {
        header?: any;
        content?: any;
        custom?: any;
    };
    export function getQueryParameterEditorType(typeString: string): {
        header?: any;
        content?: any;
        custom?: any;
    };
    export interface ILocalizationSettings extends IGlobalizeSettings {
        localization?: {
            [stringId: string]: string;
        };
    }
    export interface IGlobalizeSettings {
        currentCulture?: string;
        cldrData?: string;
        cldrSupplemental?: string;
    }
    export function initGlobalize(settings: IGlobalizeSettings): void;
    export class ObjectStructureTreeListController extends Disposable implements ITreeListController {
        dispose(): void;
        constructor(propertyNames?: string[], listPropertyNames?: string[]);
        canSelect(value: DevExpress.Analytics.Widgets.Internal.TreeListItemModel): boolean;
        dragDropHandler: DragDropHandler;
        selectedItem: DevExpress.Analytics.Widgets.Internal.TreeListItemModel;
        dblClickHandler: (item: DevExpress.Analytics.Widgets.Internal.TreeListItemModel) => void;
        select: (value: DevExpress.Analytics.Widgets.Internal.TreeListItemModel) => void;
        itemsFilter: (item: DevExpress.Analytics.Utils.IDataMemberInfo, path?: string) => boolean;
        hasItems: (item: DevExpress.Analytics.Utils.IDataMemberInfo) => boolean;
        getActions: (item: DevExpress.Analytics.Widgets.Internal.TreeListItemModel) => DevExpress.Analytics.Utils.IAction[];
        showIconsForChildItems: (item?: DevExpress.Analytics.Widgets.Internal.TreeListItemModel) => boolean;
        itemsFilterChanged?: DevExpress.Analytics.Serializer.Native.ChangeSignal;
    }
    export interface IRootItem {
        model: DevExpress.Analytics.Serializer.Native.MaybeAccessor<any>;
        displayName?: string;
        name: string;
        className: string;
        data?: any;
        hasContextMenu?: boolean;
    }
    export interface ISelectedMemberAccessor<T = unknown> {
        get: () => T;
        set: (member: T) => void;
        subscribe: (callback: () => void) => () => void;
    }
    export class ObjectStructureProviderBase extends BaseEmptyModel implements IItemsProvider {
        private _signal;
        private _changedPath;
        itemsChanged: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        changedPath(): string;
        notifyItemsChanged(path?: string): void;
        protected followGraph(rootItems: IRootItem[], collectionNames: string[]): void;
        getClassName(instance: any): any;
        createItem(currentTarget: any, propertyName: string, propertyValue: any, result: DevExpress.Analytics.Utils.IDataMemberInfo[]): void;
        getMemberByPath(target: any, path: string): any;
        getObjectPropertiesForPath(target: any, path: string, propertyName?: string): DevExpress.Analytics.Utils.IDataMemberInfo[];
        createArrayItem(currentTarget: Array<any>, result: DevExpress.Analytics.Utils.IDataMemberInfo[], propertyName?: any): void;
        getItems: (pathRequest: DevExpress.Analytics.Utils.IPathRequest) => DxPromise<DevExpress.Analytics.Utils.IDataMemberInfo[]>;
        selectedPath: string;
        selectedMember: unknown;
    }
    export class ObjectExplorerProvider extends ObjectStructureProviderBase {
        getPathByMember: (model: any) => string;
        createArrayItem(currentTarget: Array<any>, result: DevExpress.Analytics.Utils.IDataMemberInfo[], propertyName?: any): void;
        createItem(currentTarget: any, propertyName: string, propertyValue: any, result: DevExpress.Analytics.Utils.IDataMemberInfo[]): void;
        constructor(rootITems: IRootItem[], listPropertyNames?: string[], member?: ISelectedMemberAccessor | DevExpress.Analytics.Serializer.Native.IValueAccessor<unknown>, getPathByMember?: any);
        setSelectedPath: (newPath: string) => void;
        path: string;
        listPropertyNames: string[];
    }
    export class ObjectStructureProvider extends ObjectStructureProviderBase {
        private target;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ObjectStructureProvider>): void;
        constructor(target: any, displayName?: string, localizationId?: string);
    }
    export function getParameterTypeDefaultValue(type: string): unknown;
    export {};
    export class dxScrollProcessor extends Disposable {
        private _container;
        private _updateTime;
        dispose(): void;
        private _currentOffsetY;
        private _currentOffsetX;
        private _scroll;
        private _updateInterval;
        private _startUpdateScrollPosition;
        private _calculateOffset;
        constructor(_container: Element, _updateTime?: number);
        getScrollOffset(): any;
        processOffset(screenPosition: {
            x: number;
            y: number;
        }): void;
    }
    export function isValidNameSymbols(nameCandidate: string): boolean;
    export function validateName(nameCandidate: string): boolean;
    export function replaceInvalidSymbols(text: string): string;
    export const nameRequiredValidationRule: DevExpress.common.ValidationRule;
    export const nameValidationRules: DevExpress.common.ValidationRule[];
    export interface ICombinedProperty {
        result: any;
        subscriptions: DevExpress.Analytics.Utils.IDisposable[];
    }
    export class CombinedPropertiesModel extends BaseEmptyModel {
        private mergedMembers;
        hasMergedMembers(): boolean;
        noteMember(): void;
        declareProperty(propertyName: string, source: DevExpress.Analytics.Serializer.Native.IValueAccessor<unknown>): void;
        onPropertyChanged(): void;
        disabled: boolean;
    }
    export class CombinedObject {
        private static getInfo;
        private static getInfoPropertyDependencies;
        private static isPropertyDisabled;
        private static getDisabledPropertyDependencies;
        private static getPath;
        private static getPathPropertyDependencies;
        private static isPropertyVisible;
        private static getVisiblePropertyDependencies;
        private static mergeProperty;
        static _createProperty(result: any, propertyName: any, propertyValue: any): void;
        static _merge(controls: any[], undoEngine?: () => DevExpress.Analytics.Utils.UndoEngine, customMerge?: any, ignoreProperties?: any): {
            result: IControlPropertiesModel;
            subscriptions: DevExpress.Analytics.Utils.IDisposable[];
        };
        static mergeControls(controls: any[], undoEngine?: () => DevExpress.Analytics.Utils.UndoEngine, customMerge?: any, ignoreProperties?: string[]): {
            result: any;
            subscriptions: DevExpress.Analytics.Utils.IDisposable[];
        };
        static getEditableObject(selectionProvider: ISelectionProvider, undoEngine?: () => DevExpress.Analytics.Utils.UndoEngine, customMerge?: any): DevExpress.Analytics.Serializer.Native.IValueAccessor<any>;
    }
    /// <reference types="jquery" />
    export function createDeferred<T = any>(): JQueryDeferred<T>;
    export function createDesigner<T extends DesignerRootModel = DesignerRootModel>(model: DevExpress.Analytics.Serializer.Native.IValueAccessor<IModel>, surface: DevExpress.Analytics.Serializer.Native.IValueAccessor<ISurfaceContext>, controlsFactory: DevExpress.Analytics.Utils.ControlsFactory, groups?: GroupObject, editors?: DevExpress.Analytics.Utils.ISerializationInfoArray, parts?: IDesignerPart[], rtl?: boolean, selection?: SurfaceSelection, designControlsHelper?: DesignControlsHelper, undoEngine?: DevExpress.Analytics.Serializer.Native.IValueAccessor<UndoEngine>, customMerge?: (propertyName: any, controls: any, undoEngine: any) => ICombinedProperty, snapLinesCollector?: SnapLinesCollector, groupLocalizationIDs?: {
        [key: string]: string;
    }, rootModel?: T): T;
    export interface IDataSourceInfo {
        name: string;
        specifics?: string;
        id?: string;
        ref?: string;
        data: any;
        hasErrors?: boolean;
        dataSerializer?: string;
        isSqlDataSource?: boolean;
        isFilterableDataSource?: boolean;
        isJsonDataSource?: boolean;
        isMongoDBDataSource?: boolean;
        isObjectDataSource?: boolean;
        isFederationDataSource?: boolean;
        isListType?: boolean;
        isSupportQueries?: boolean;
    }
    export interface IItemsExtender {
        beforeItemsFilled: (request: DevExpress.Analytics.Utils.IPathRequest, items: DevExpress.Analytics.Utils.IDataMemberInfo[]) => boolean;
        afterItemsFilled?: (request: DevExpress.Analytics.Utils.IPathRequest, items: DevExpress.Analytics.Utils.IDataMemberInfo[]) => void;
        itemsChanged?: DevExpress.Analytics.Serializer.Native.ChangeSignal;
    }
    export class FieldListProvider implements IItemsProvider {
        private _extenders;
        private _patchRequest;
        private _beforeFieldListCallback;
        private _afterFieldListCallBack;
        itemsChanged: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        constructor(fieldListCallback: (pathRequest: DevExpress.Analytics.Utils.IPathRequest) => DxPromise<DevExpress.Analytics.Utils.IDataMemberInfo[]>, rootItems: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IDataSourceInfo[]>, extenders?: IItemsExtender[], rootItemsNoDragable?: boolean);
        deferreds: DxDeferred<DevExpress.Analytics.Utils.IDataMemberInfo[]>[];
        dispose: () => void;
        getItems: (IPathRequest: any) => DxPromise<DevExpress.Analytics.Utils.IDataMemberInfo[]>;
    }
    export function nativeStandIn<T extends object>(values: T, extras?: object): T & DevExpress.Analytics.Serializer.Native.IModel;
    export function mute(): void;
    export function unmute(): void;
    export function collectIncorrectSyntax(content: string, fileName: string): string[];
    export function createPasswordSerializationInfo(info: DevExpress.Analytics.Utils.ISerializationInfo, isNew?: boolean): DevExpress.Analytics.Utils.ISerializationInfo;
    export function base64DecodeUnicode(base64string: string): string;
    export enum SpecificTypes {
        Date = "Date",
        DateTime = "DateTime",
        Time = "Time",
        DateTimeOffset = "DateTimeOffset",
        Integer = "Integer",
        String = "String",
        Bool = "Bool",
        Float = "Float",
        Enum = "Enum",
        Guid = "guid"
    }
    export function _isNumericTypeSpecific(specific: string): boolean;
    export function _isDateTypeSpecific(specific: string): boolean;
    export interface _ICommonCallbacksHandler {
        customizeActions?: (actions: DevExpress.Analytics.Utils.IAction[]) => void;
        customizeLocalization?: (callbacks?: DxPromise<any>[]) => void;
        onServerError?: (e: any) => void;
        onInitializing?: () => void;
        beforeRender?: (designerModel: any) => void;
    }
    export interface CustomizeMenuActionsCallbacksHandler<TSender> {
        CustomizeMenuActions?: (sender: TSender, args: {
            Actions: DevExpress.Analytics.Utils.IAction[];
        }) => void;
    }
    export interface ICommonCallbacksHandler<TSender, TBeforeRenderSender> extends CustomizeMenuActionsCallbacksHandler<TSender>, _ICommonCallbacksHandler {
        OnInitializing?: (sender: TSender) => void;
        BeforeRender?: (sender: TSender, args: TBeforeRenderSender) => void;
        CustomizeLocalization?: (sender: TSender, args: ICustomizeLocalizationEventArgs) => void;
        OnServerError?: (sender: TSender, args: {
            Error: any;
        }) => void;
    }
    export interface ICustomizeLocalizationEventArgs {
        LoadMessages: (messages: DxPromise<any> | any | null) => void;
        SetAvailableCultures: (customCultures: any) => void;
        WidgetLocalization: typeof DevExpress.localization;
    }
    export interface ICommonBindingCustomizationHandler<T> {
        _eventSenderCreated?: (sender: T) => void;
    }
    export type ButtonOptions = DevExpress.ui.dxButton.Properties & {
        template?: any;
    };
    export class dxButtonWithTemplate extends dxButton {
        constructor(element: Element, options?: ButtonOptions);
        _patchOptionValues(options: any): any;
    }
    export function InitButtonWithTemplate(element: Element, options?: ButtonOptions): () => void;
    export class DisplayExpressionConverter implements IDisplayExpressionConverter {
        private displayNameProvider;
        private _replaceNames;
        constructor(displayNameProvider: DevExpress.Analytics.Utils.IDisplayNameProvider);
        toDisplayExpression(path: string, expression: string): DxPromise<string>;
        toRealExpression(path: string, expression: string): DxPromise<any>;
    }
    export interface IEditorWithIconsViewModel extends IEditorViewModel {
        left: boolean;
        right: boolean;
        top: boolean;
        bottom: boolean;
        value: string;
    }
    export abstract class EditorWithIcons extends Editor<string> {
        abstract updateModel(value: string): void;
        constructor(modelPropertyInfo: DevExpress.Analytics.Utils.ISerializationInfo, options: DevExpress.Analytics.Widgets.IObjectPropertyOptions);
        createViewModel(): DevExpress.Analytics.Widgets.IEditorViewModel;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<EditorWithIcons>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<EditorWithIcons>): void;
        value: string;
        left: boolean;
        right: boolean;
        top: boolean;
        bottom: boolean;
    }
    export class BordersModel {
        static fromString(value: string): BordersModel;
        left: boolean;
        right: boolean;
        top: boolean;
        bottom: boolean;
    }
    export class BordersEditor extends EditorWithIcons {
        createViewModel(): DevExpress.Analytics.Widgets.IEditorViewModel;
        setValue(name: string): void;
        setAll(): void;
        setNone(): void;
        updateModel(value: string): void;
        updateValue(): void;
    }
    export {};
    export {};
    export {};
    export {};
    export interface ISearchHighlightOptions {
        text: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>;
        textToSearch: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>;
        searchOptions?: ISearchOptions;
    }
    export class HighlightEngine extends Disposable {
        private _$spanProtect;
        private _$spanSearch;
        private _options;
        private _update;
        changeSignal: ((callback: () => void) => () => void) & {
            notify: () => void;
        };
        content: string;
        update(options: ISearchHighlightOptions): void;
        private _getHighlightContent;
        constructor(options: ISearchHighlightOptions);
    }
    export function cloneHtmlBinding(data: HighlightEngine, element: any, valueAccessor: () => ISearchHighlightOptions, allBindings: any, viewModel: any, bindingContext: any): void;
    export class ToolbarKeyboardHelper extends KeyboardHelperWithArrowButtonBase {
        private _buttonModels;
        private _rtl;
        controlElementClassName: string;
        liveRegionId: string;
        private _buttonsSubscriptions;
        private _initializationTimeout;
        private _subscribeButtonsAndInitialize;
        private _initialize;
        createControlElement(element: HTMLElement, index?: number): ToolbarItemElement;
        private _moveFocusToSibling;
        constructor(_buttonModels: BaseAction[], _rtl?: boolean);
        itemHandleEnterKey(e: any, index: any): boolean;
        itemHandleSpaceKey(e: any, index: any): boolean;
        itemHandleLeftArrowKey(e: any, index?: any): boolean;
        itemHandleRightArrowKey(e: any, index?: any): boolean;
        handleEscKey(e: any): boolean;
        dispose(): void;
        get buttonModels(): BaseAction[];
    }
    class ToolbarItemElement extends ControlElementWithParentHighlight {
        element: HTMLElement;
        private _toolbarItemModel;
        private _liveRegion;
        private _moveFocusToSibling?;
        protected _borderCssClassName: string[];
        private _selectBox;
        private _menu;
        private _isComplexItem;
        dispose(): void;
        constructor(element: HTMLElement, _toolbarElement: HTMLElement, _toolbarItemModel: BaseAction, _liveRegion: (isAssertive?: boolean) => IAccessibilityLiveRegion, _moveFocusToSibling?: (item: ToolbarItemElement, offset: number) => void);
        private _menuArrowKeyHandler;
        private _focusMenu;
        setFocus(): void;
        actionExecute(): void;
        cancelAction(): boolean;
    }
    export {};
    export class TreeListKeyboardHelper extends ListKeyboardHelper {
        private _rootHolder;
        controlElementClassName: string;
        constructor(_rootHolder: {
            root: DevExpress.Analytics.Widgets.Internal.TreeListItemModel;
        });
        private _setFocusToParentNode;
        private _toggleCollapsed;
        private _toggleSelected;
        private _getItemModel;
        createControlElement(element: HTMLElement, index?: number): AccessibilityControlElementBase;
        itemHandleLeftArrowKey(e: KeyboardEvent, index: number): boolean;
        itemHandleRightArrowKey(e: KeyboardEvent, index: number): boolean;
        itemHandleEnterKey(e: KeyboardEvent, index: number): boolean;
        itemHandleSpaceKey(e: KeyboardEvent, index: number): boolean;
        clickHandler(e: Event, index: number): void;
    }
    export interface ILicenseInfoOptions {
        isLicensed: boolean;
        buyNowLink: string;
        licensingDocLink: string;
        version: string;
        subscriptions: string;
        trialExpired?: boolean;
        libraries?: string;
        licenseId?: string;
        licenseSource?: string;
    }
    export function _addLicenseTrigger(licenseOptions?: ILicenseInfoOptions): void;
}
declare module DevExpress.Analytics.Widgets {
    import Disposable = DevExpress.Analytics.Utils.Disposable;
    import CustomRule = DevExpress.common.CustomRule;
    import ValidationRule = DevExpress.common.ValidationRule;
    import dxValidatorOptions = DevExpress.ui.dxValidator.Properties;
    import IEditorInfo = DevExpress.Analytics.Utils.IEditorInfo;
    import IPropertiesAccessibilityProvider = DevExpress.Analytics.Internal.IPropertiesAccessibilityProvider;
    import IControlPropertiesModel = DevExpress.Analytics.Internal.IControlPropertiesModel;
    import ISerializationInfo = DevExpress.Analytics.Utils.ISerializationInfo;
    import ISerializationInfoArray = DevExpress.Analytics.Utils.ISerializationInfoArray;
    import PopupService = DevExpress.Analytics.Internal.PopupService;
    import IEditorAddon = DevExpress.Analytics.Internal.IEditorAddon;
    import BaseRenderingModel = DevExpress.Analytics.Serializer.Native.BaseRenderingModel;
    import EngineType = DevExpress.Analytics.Serializer.Native.EngineType;
    import IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel;
    import MaybeAccessor = DevExpress.Analytics.Serializer.Native.MaybeAccessor;
    import IPopoverViewModel = DevExpress.Analytics.Utils.Native.IPopoverViewModel;
    import Popover = DevExpress.Analytics.Utils.Native.Popover;
    import DesignerRootModel = DevExpress.Analytics.Internal.DesignerRootModel;
    import PropertyChangedEventArgs = DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs;
    import DerivedSource = DevExpress.Analytics.Serializer.Native.DerivedSource;
    import DxDeferred = DevExpress.Analytics.Internal.DxDeferred;
    import CriteriaEditorModelBase = DevExpress.Analytics.Widgets.Internal.CriteriaEditorModelBase;
    import IValueAccessor = DevExpress.Analytics.Serializer.Native.IValueAccessor;
    import TextEditorButton = DevExpress.common.TextEditorButton;
    import IModelAction = DevExpress.Analytics.Internal.IModelAction;
    import ValidatorOptions = DevExpress.ui.dxValidator.Properties;
    import IDisplayedValue = DevExpress.Analytics.Utils.IDisplayedValue;
    import getLocalization = DevExpress.Analytics.Utils.getLocalization;
    import getParentContainer = DevExpress.Analytics.Internal.getParentContainer;
    import InitializedEventInfo = DevExpress.events.InitializedEventInfo;
    import ITabPanelViewModel = DevExpress.Analytics.Utils.ITabPanelViewModel;
    import IActionViewModel = DevExpress.Analytics.Utils.IActionViewModel;
    import ITreeListItemViewModel = DevExpress.Analytics.Widgets.Internal.ITreeListItemViewModel;
    import ICollectionEditorViewModel = DevExpress.Analytics.Widgets.Internal.ICollectionEditorViewModel;
    import IDisplayNameProvider = DevExpress.Analytics.Utils.IDisplayNameProvider;
    import IItemsProvider = DevExpress.Analytics.Utils.IItemsProvider;
    import TreeListController = DevExpress.Analytics.Widgets.Internal.TreeListController;
    import getDisplayName = DevExpress.Analytics.Widgets.Internal.getDisplayName;
    import DataMemberTreeListController = DevExpress.Analytics.Widgets.Internal.DataMemberTreeListController;
    import IDateTimeOffsetPartsViewModel = DevExpress.Analytics.Widgets.Internal.IDateTimeOffsetPartsViewModel;
    import RequiredNullableEditor = DevExpress.Analytics.Widgets.Internal.RequiredNullableEditor;
    import CodeCompletor = DevExpress.Analytics.Widgets.Internal.CodeCompletor;
    import ICompletionRootItem = DevExpress.Analytics.Widgets.Internal.ICompletionRootItem;
    import DisplayExpressionConverter = DevExpress.Analytics.Internal.DisplayExpressionConverter;
    import CriteriaOperator = DevExpress.Analytics.Criteria.CriteriaOperator;
    import ResizeHelper = DevExpress.Analytics.Widgets.Internal.ResizeHelper;
    import IExpressionEditorFunction = DevExpress.Analytics.Widgets.Internal.IExpressionEditorFunction;
    import IExpressionEditorToolsViewModel = DevExpress.Analytics.Widgets.Internal.IExpressionEditorToolsViewModel;
    import Tools = DevExpress.Analytics.Widgets.Internal.Tools;
    import ExpressionEditorParametersTreeListController = DevExpress.Analytics.Widgets.Internal.ExpressionEditorParametersTreeListController;
    import ICriteriaEditorContext = DevExpress.Analytics.Widgets.Internal.ICriteriaEditorContext;
    import ICriteriaEditorViewModel = DevExpress.Analytics.Widgets.Internal.ICriteriaEditorViewModel;
    import DxPromise = DevExpress.Analytics.Internal.DxPromise;
    import ICriteriaChangeOperator = DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator;
    import AggregateOperandSurface = DevExpress.Analytics.Widgets.Filtering.AggregateOperandSurface;
    import BetweenOperandSurface = DevExpress.Analytics.Widgets.Filtering.BetweenOperandSurface;
    import BinaryOperandSurface = DevExpress.Analytics.Widgets.Filtering.BinaryOperandSurface;
    import CriteriaOperatorSurface = DevExpress.Analytics.Widgets.Filtering.CriteriaOperatorSurface;
    import FunctionOperandSurface = DevExpress.Analytics.Widgets.Filtering.FunctionOperandSurface;
    import GroupOperandSurface = DevExpress.Analytics.Widgets.Filtering.GroupOperandSurface;
    import InOperandSurface = DevExpress.Analytics.Widgets.Filtering.InOperandSurface;
    import OperandParameterSurface = DevExpress.Analytics.Widgets.Filtering.OperandParameterSurface;
    import OperandPropertySurface = DevExpress.Analytics.Widgets.Filtering.OperandPropertySurface;
    import OperandValueSurface = DevExpress.Analytics.Widgets.Filtering.OperandValueSurface;
    import UnaryOperandSurface = DevExpress.Analytics.Widgets.Filtering.UnaryOperandSurface;
    import FilterEditorAddOn = DevExpress.Analytics.Widgets.Internal.FilterEditorAddOn;
    import FilterEditorSerializer = DevExpress.Analytics.Widgets.Internal.FilterEditorSerializer;
    import FilterEditorTreeListController = DevExpress.Analytics.Widgets.Internal.FilterEditorTreeListController;
    import CriteriaSurfaceValidator = DevExpress.Analytics.Widgets.Internal.CriteriaSurfaceValidator;
    import ITreeListOptions = DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
    import BaseEmptyModel = DevExpress.Analytics.Serializer.Native.BaseEmptyModel;
    import QueryBuilderRootModel = DevExpress.QueryBuilder.Internal.QueryBuilderRootModel;
    import FontModificatorsModel = DevExpress.Analytics.Widgets.Internal.FontModificatorsModel;
    import FontModel = DevExpress.Analytics.Widgets.Internal.FontModel;
    import IPopupServiceViewModel = DevExpress.Analytics.Internal.IPopupServiceViewModel;
    import FilterEditorCodeCompletor = DevExpress.Analytics.Widgets.Internal.FilterEditorCodeCompletor;
    import ICriteriaOperatorSurfaceViewModel = DevExpress.Analytics.Widgets.Filtering.ICriteriaOperatorSurfaceViewModel;
    import IStandardPattern = DevExpress.Analytics.Widgets.Internal.IStandardPattern;
    import ILocalizationInfo = DevExpress.Analytics.Internal.ILocalizationInfo;
    export class EditorValidator extends Disposable {
        private _editor;
        private _lastValidatorOptions;
        private _lastModelOverridableRules;
        private _validatorInstance;
        private _onValidatedHandler;
        dispose(): void;
        constructor(_editor: Editor);
        _isValid(validationRules: any, newValue: any): {
            brokenRule?: any;
            isValid?: boolean;
            validationRules?: Array<any>;
            value?: any;
        };
        get validatorInstance(): any;
        set validatorInstance(newValue: any);
        get onValidatedHandler(): any;
        set onValidatedHandler(newValue: any);
        getValidationRules(): DevExpress.common.ValidationRule[];
        getValidatorOptions(templateValidatorOptions?: any): DevExpress.ui.dxValidator.Properties;
        areRulesChanged(overridableRuleSet: DevExpress.common.CustomRule[]): number | boolean;
        wrapOnValidatorInitialized(options: DevExpress.ui.dxValidator.Properties): void;
        _onValidatorInitialized(e: any): void;
        _concatValidationRules(validatorOptions: DevExpress.ui.dxValidator.Properties, validationRules: DevExpress.common.ValidationRule[]): DevExpress.common.ValidationRule[];
        _wrapValidatorEvents(validatorOptions: DevExpress.ui.dxValidator.Properties): DevExpress.ui.dxValidator.Properties;
        private _dropValidatedRules;
        assignWithValidation(newValue: any, assignValueFunc: () => void): void;
    }
    export type BaseEditors = "bool" | "boolSelect" | "numeric" | "modificators" | "combobox" | "comboboxEditable" | "text" | "image" | "file" | "commonCollection" | "font" | "stringArray" | "guid" | "date" | "dateOnly" | "timeOnly" | "dateTimeOffset" | "nullableDate" | "borders" | "textAlignment" | "objecteditorCustom" | "objecteditor" | "inplaceObjectEditor" | "field" | "dataMember" | "filterEditor" | "formatEditor" | "expressionEditor" | "customColorEditor" | "sbyte" | "decimal" | "int64" | "int32" | "int16" | "single" | "double" | "byte" | "uint16" | "uint32" | "uint64";
    export function registerOnce(register: () => void): () => void;
    export class EditorTemplates<T extends string> {
        private _useDeferredRegistration;
        private _editorTemplates;
        constructor(_useDeferredRegistration?: boolean);
        register(name: T, editorInfo: DevExpress.Analytics.Utils.IEditorInfo): void;
        unregister(name: T): void;
        registerEditors(editors: {
            [K in T]?: DevExpress.Analytics.Utils.IEditorInfo;
        }): void;
        getEditor(name: T): DevExpress.Analytics.Utils.IEditorInfo;
    }
    export const editorTemplates: EditorTemplates<BaseEditors>;
    export interface IObjectPropertiesViewModel extends IViewModel {
        editors: IEditorViewModel[];
        popover: DevExpress.Analytics.Utils.Native.IPopoverViewModel;
        rtl: boolean;
    }
    export interface IObjectPropertiesOptions extends Partial<Omit<IObjectPropertyOptions, "rootContext">> {
        rootContext: DevExpress.Analytics.Internal.DesignerRootModel;
        editorsInfo?: {
            editors?: DevExpress.Analytics.Utils.ISerializationInfoArray | (() => DevExpress.Analytics.Utils.ISerializationInfoArray);
        };
        recreateEditors?: boolean;
    }
    export class ObjectProperties<TViewModel extends IObjectPropertiesViewModel = IObjectPropertiesViewModel> extends BaseRenderingModel<TViewModel> {
        private _viewModelSubscription;
        private readonly editorsChanged;
        private _infoSubscription;
        updateModel: (model: any) => void;
        _getInfoComputed: DevExpress.Analytics.Utils.ISerializationInfoArray;
        protected _accessibilityProvider: DevExpress.Analytics.Internal.IPropertiesAccessibilityProvider;
        protected _parent: Editor;
        private initEditorViewModels;
        createViewModel(): TViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ObjectProperties<TViewModel>>): void;
        update(viewModel: DevExpress.Analytics.Internal.IControlPropertiesModel): void;
        private _cleanEditorsSubscriptions;
        dispose(): void;
        cleanSubscriptions(): void;
        cleanEditors(): void;
        findEditorByInfo(serializationInfo: DevExpress.Analytics.Utils.ISerializationInfo): Editor<unknown, DevExpress.Analytics.Internal.IControlPropertiesModel>;
        createEditor(modelPropertyInfo: DevExpress.Analytics.Utils.ISerializationInfo): Editor<unknown, DevExpress.Analytics.Internal.IControlPropertiesModel>;
        createEditors(serializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray): Editor<unknown, DevExpress.Analytics.Internal.IControlPropertiesModel>[];
        registerAccessibilityProvider(accessibilityProvider: DevExpress.Analytics.Internal.IPropertiesAccessibilityProvider): void;
        private _createEditors;
        updateEditorsInfo(model: DevExpress.Analytics.Internal.IControlPropertiesModel, info: DevExpress.Analytics.Utils.ISerializationInfoArray): void;
        protected _update(viewModel: DevExpress.Analytics.Internal.IControlPropertiesModel, editorsInfo: IObjectPropertiesOptions["editorsInfo"], recreateEditors: boolean): void;
        private _describesSameEditors;
        private _recreateEditors;
        private _textToSearch;
        searchText(text: string): void;
        constructor(viewModel: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IControlPropertiesModel>, { editorsInfo, popupService, popover, level, recreateEditors, searchEnabled, rootContext, parent, engineType, textToSearch, accessibilityMode }?: IObjectPropertiesOptions);
        level: number;
        readonly accessibilityMode: string;
        popupService: DevExpress.Analytics.Internal.PopupService;
        popover: DevExpress.Analytics.Utils.Native.Popover;
        recreateEditors: boolean;
        searchEnabled: boolean;
        rootContext: DevExpress.Analytics.Internal.DesignerRootModel;
        engineType: DevExpress.Analytics.Serializer.Native.EngineType;
        createEditorAddOn: (editor: Editor) => DevExpress.Analytics.Internal.IEditorAddon;
        createEditorDescriptionAddOn: (editor: Editor) => DevExpress.Analytics.Internal.IEditorAddon;
        rtl: boolean;
        getEditors(): Editor<unknown, DevExpress.Analytics.Internal.IControlPropertiesModel>[];
        get editors(): Editor<unknown, DevExpress.Analytics.Internal.IControlPropertiesModel>[];
        readonly visible: boolean;
        _editors: Editor[];
    }
    export interface IPropertyGridEditorViewModel extends IEditorViewModel {
        viewmodel: IObjectPropertiesViewModel;
    }
    export class PropertyGridEditor<TValue = DevExpress.Analytics.Internal.IControlPropertiesModel> extends Editor<TValue> {
        private popover;
        private popupService;
        createViewModel(): IEditorViewModel;
        dispose(): void;
        private showInnerContent;
        protected readIsSearchedProperty(): boolean;
        protected isSearchedPropertySources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        protected visibleSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        protected updateViewModelEditors(): void;
        protected updateViewModelModel(): void;
        protected onViewModelPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<PropertyGridEditor>): void;
        update(viewModel: DevExpress.Analytics.Internal.IControlPropertiesModel): void;
        constructor(modelPropertyInfo: DevExpress.Analytics.Utils.ISerializationInfo, options: IObjectPropertyOptions);
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<PropertyGridEditor<TValue>>): void;
        createObjectProperties(): ObjectProperties<IObjectPropertiesViewModel>;
        protected getEditorInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        protected getPropertiesOptions(): IObjectPropertiesOptions;
        protected getStandardPropertiesOptions(): IObjectPropertiesOptions;
        registerAccessibilityProvider(accessibilityProvider: DevExpress.Analytics.Internal.IPropertiesAccessibilityProvider): void;
        viewmodel: ObjectProperties;
        readonly visibleByName: boolean;
    }
    export class PropertyGridEditorFlat extends PropertyGridEditor {
        createObjectProperties(): ObjectProperties<IObjectPropertiesViewModel>;
    }
    export abstract class PropertyGridEditorSimple<TValue = unknown, TModel = DevExpress.Analytics.Internal.IControlPropertiesModel> extends PropertyGridEditor<TValue> {
        editableModel: TModel;
        protected getPropertiesOptions(): IObjectPropertiesOptions;
        protected updateViewModelEditors(): void;
        protected updateViewModelModel(): void;
        protected abstract getTargetModel(): TModel;
        createObjectProperties(): ObjectProperties<IObjectPropertiesViewModel>;
    }
    export function addTemplate(templateName: string, templateMarkup: string): void;
    export function getTemplate(_id: string): string;
    export interface IAIExpressionGeneratorViewModel extends IViewModel<AIExpressionGenerator> {
        expressionInNL: string;
        onExpressionInNLChanged: (e: {
            value: string;
        }) => void;
        promptPlaceholder: string;
        isLoading: boolean;
        buttons: DevExpress.common.TextEditorButton[];
        getLoadPanelOptions: (element: HTMLElement) => object;
        initialize: (editor: DevExpress.Analytics.Widgets.Internal.CriteriaEditorModelBase) => IAIExpressionGeneratorViewModel;
    }
    export class AIExpressionGenerator extends BaseRenderingModel<IAIExpressionGeneratorViewModel> {
        private getModel;
        deferredUpdateViewModel(): boolean;
        constructor(getModel: () => {
            serialize: () => string;
        }, uri: string, errorCallback: (errorMessage: string) => void);
        private isGenerationDisabled;
        reset(): void;
        initialize(editor: DevExpress.Analytics.Widgets.Internal.CriteriaEditorModelBase): this;
        getLoadPanelOptions(element: HTMLElement): {
            visible: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
            position: {
                of: HTMLElement;
            };
            container: HTMLElement;
            wrapperAttr: {
                class: string;
            };
        };
        getLoadingPanelContainer(element: HTMLElement): HTMLElement;
        generateAndApplyExpression(): void;
        applyExpression(): void;
        failRequestHandler(errorMessage: string): void;
        generateExpression(): any;
        dispose(): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<AIExpressionGenerator>): void;
        private createButtons;
        createViewModel(): IAIExpressionGeneratorViewModel;
        expressionInNL: string;
        isLoading: boolean;
        generatedExpressionResult: string;
        handleUri: string;
        errorCallback: (errorMessage: string) => void;
        container: any;
        editor: DevExpress.Analytics.Widgets.Internal.CriteriaEditorModelBase;
        dxGenerateExpressionDeferred: DevExpress.Analytics.Internal.DxDeferred;
        promptPlaceholder: string;
    }
    export function createViewModel(this: Editor, viewModel: DevExpress.Analytics.Serializer.Native.IViewModel): IEditorViewModel;
    export function updateEditorViewModel(this: Editor, args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<Editor>): void;
    export interface ICollapsedViewModel {
        collapsed: boolean;
        collapsedAccessor: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        alwaysShow?: boolean;
    }
    export interface IEditorViewModel<T = any> extends IViewModel, ICollapsedViewModel {
        getOptions(options: any): any;
        value: T;
        onValueChanged: (e: any) => void;
        onInitialized: (e: DevExpress.events.InitializedEventInfo<unknown>) => void;
        disabled: boolean;
        displayName: string;
        fullDisplayName: string;
        description: string;
        editorDescriptionAddon: DevExpress.Analytics.Internal.IEditorAddon;
        editorTemplate: string;
        createEditorAddOn: (editor: IEditorViewModel<T>) => DevExpress.Analytics.Internal.IEditorAddon;
        createDescriptionAddOn: (editor: IEditorViewModel<T>) => DevExpress.Analytics.Internal.IEditorAddon;
        validationRules: any;
        getLocalization: typeof DevExpress.Analytics.Utils.getLocalization;
        getPopupContainer: typeof DevExpress.Analytics.Internal.getParentContainer;
        getDisabled: () => boolean;
        setDisabledChangedEvent: (callback: (newValue: boolean) => void) => () => void;
        valueAccessor: DevExpress.Analytics.Serializer.Native.IValueAccessor<T>;
        editorInputId: string;
        padding: any;
        values: any[];
        validatorOptions: any;
        getValidatorOptions: (validatorOptions: any, validationRules?: any) => any;
        onCustomItemCreating: (e: any) => void;
        level: number;
        info: DevExpress.Analytics.Utils.ISerializationInfo;
        templateName: string;
        editorOptions: any;
        extendedOptions: any;
        contentTemplateName: string;
        isPropertyHighlighted: boolean;
        labelAttributes: {
            title: string;
            for: string | null;
            "data-dx-for": string | null;
        };
        isComplexEditor: boolean;
        accessibilityMode: string;
        accessibilityAttributes: {
            role?: string;
            id?: string;
            "aria-label"?: string;
            "aria-owns"?: string;
            "aria-controls"?: string;
            "aria-expanded"?: "true" | "false";
        };
        headerId: string;
        contentId: string;
        textToSearch: string;
        isRequired: boolean;
        isPropertyModified: boolean;
        editorCreated: boolean;
        visible: boolean;
        hasBeenVisible: boolean;
        setIsRendered: (val: boolean) => void;
        visibilityChanged: (newValue: boolean) => void;
        rootContext: DevExpress.Analytics.Internal.DesignerRootModel;
    }
    export type MixedEditorType = IEditorViewModel | Editor;
    export function unwrapEditor(editor: MixedEditorType): Editor;
    export interface IObjectPropertyOptions {
        level: number;
        searchEnabled: boolean;
        popover: DevExpress.Analytics.Utils.Native.Popover;
        popupService: DevExpress.Analytics.Internal.PopupService;
        rootContext: DevExpress.Analytics.Internal.DesignerRootModel;
        parent: Editor;
        engineType?: DevExpress.Analytics.Serializer.Native.EngineType;
        textToSearch?: string;
        accessibilityMode?: string;
    }
    export class Editor<TValue = unknown, TModel extends DevExpress.Analytics.Internal.IControlPropertiesModel = DevExpress.Analytics.Internal.IControlPropertiesModel> extends BaseRenderingModel<IEditorViewModel> {
        createViewModel(): IEditorViewModel;
        deferredUpdateViewModel(): boolean;
        getEngineType(): DevExpress.Analytics.Serializer.Native.EngineType;
        private _engineType;
        _setPadding(position: string, value: number): {};
        _model: TModel;
        readonly parent: Editor;
        readonly isSearchedProperty: boolean;
        isParentSearched: boolean;
        rtl: boolean;
        _accessibilityProvider: DevExpress.Analytics.Internal.IPropertiesAccessibilityProvider;
        private _validator;
        __rendered: boolean;
        __initialize(): void;
        protected onInitialized(isFirstRender: boolean): void;
        dispose(): void;
        protected readIsSearchedProperty(): boolean;
        protected isSearchedPropertySources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        protected matchesSearchByName(): boolean;
        setEditorValue(newValue: TValue): void;
        protected readDisabled(): boolean;
        protected disabledSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        protected visibleSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        constructor(modelPropertyInfo: DevExpress.Analytics.Utils.ISerializationInfo, { level, searchEnabled, popover, rootContext, parent, engineType, textToSearch, accessibilityMode }: IObjectPropertyOptions);
        _checkVisibility(): boolean;
        _shouldSkipHighlighting(propertyName: string): boolean;
        _cachedValue: TValue;
        private _assignValue;
        private _init;
        private _getInfoFromModel;
        protected shouldSyncViewModelValue(): boolean;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<Editor<TValue, TModel>>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<Editor<TValue, TModel>>): void;
        update(viewModel: TModel): void;
        getOptions(templateOptions: any): object;
        _getExtendedOptions(): object;
        getValidatorOptions(templateValidatorOptions: any): DevExpress.ui.dxValidator.Properties;
        registerAccessibilityProvider(accessibilityProvider: DevExpress.Analytics.Internal.IPropertiesAccessibilityProvider): void;
        _getEditorValidationRules(): DevExpress.common.ValidationRule[];
        getValidationRules(): DevExpress.common.ValidationRule[];
        setIsRendered(val: boolean): void;
        get validationRules(): DevExpress.common.ValidationRule[];
        get fullDisplayName(): string;
        padding: {
            [key: string]: number;
        };
        level: number;
        textToSearch: string;
        info: DevExpress.Analytics.Utils.ISerializationInfo;
        name: string;
        readonly displayName: string;
        readonly description: string;
        editorDescriptionAddon: DevExpress.Analytics.Internal.IEditorAddon;
        templateName: string;
        contentTemplateName: string;
        editorTemplate: string;
        readonly values: DevExpress.Analytics.Utils.IDisplayedValue[];
        readonly value: TValue;
        isEditorSelected: boolean;
        isRequired: boolean;
        readonly isPropertyModified: boolean;
        readonly isPropertyHighlighted: boolean;
        readonly labelAttributes: {
            title: string;
            for: string | null;
            "data-dx-for": string | null;
        };
        readonly disabled: boolean;
        readonly visible: boolean;
        readonly hasBeenVisible: boolean;
        isRendered: boolean;
        headerId: string;
        contentId: string;
        editorInputId: string;
        readonly accessibilityMode: string;
        parentName: string;
        editorCreated: boolean;
        getPopupServiceActions(): DevExpress.Analytics.Internal.IModelAction[];
        readonly editorOptions: DevExpress.Analytics.Utils.ISerializationInfo["editorOptions"];
        validatorOptions: DevExpress.Analytics.Utils.ISerializationInfo["validatorOptions"];
        readonly defaultValue: TValue;
        get isComplexEditor(): boolean;
        collapsed: boolean;
        alwaysShow: boolean;
        rootContext: DevExpress.Analytics.Internal.DesignerRootModel;
        searchEnabled: boolean;
        protected element: HTMLElement;
    }
    export function createEditorDescriptionAddOn(editor: IEditorViewModel | Editor, popover: DevExpress.Analytics.Utils.Native.Popover): DevExpress.Analytics.Internal.IEditorAddon;
    export function applyEditorOptions<TOptions>(currentOptions: TOptions, expectedOptions: TOptions): boolean;
    export function mergeEditorOptions<TOptions>(expectedOptions: TOptions, currentOptions: TOptions): TOptions;
    export interface IColorPickerEditorViewModel extends IEditorViewModel<string> {
        displayValue: string;
    }
    export class ColorPickerEditor extends Editor<string> {
        private getDisplayValue;
        constructor(...args: ConstructorParameters<typeof Editor>);
        setEditorValue(newValue: string): void;
        createViewModel(): IColorPickerEditorViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ColorPickerEditor>): void;
        displayValue: string;
    }
    export type AnalyticsTemplate = {
        "dxrd-right-panel-template-base": DevExpress.Analytics.Utils.ITabPanelViewModel;
        "dxrd-toolbar-tmplt": Array<DevExpress.Analytics.Utils.IActionViewModel>;
        "dx-propertieseditor": IObjectPropertiesViewModel;
        "dx-text": IEditorViewModel;
        "dx-number-editor": IEditorViewModel;
        "dx-date": IEditorViewModel;
        "dx-selectbox": IEditorViewModel;
        "dx-boolean-select": IEditorViewModel;
        "dx-treelist-item": DevExpress.Analytics.Widgets.Internal.ITreeListItemViewModel;
        "dx-treelist-header-item": DevExpress.Analytics.Widgets.Internal.ITreeListItemViewModel;
        "dx-treelist-item-text-content": DevExpress.Analytics.Widgets.Internal.ITreeListItemViewModel;
        "dx-treelist-header-item-caption-content": DevExpress.Analytics.Widgets.Internal.ITreeListItemViewModel;
        "dxrd-guid": IEditorViewModel;
        "dx-property-editor": IEditorViewModel;
        "dx-objectEditorContent": IPropertyGridEditorViewModel;
        "dx-boolean": IEditorViewModel;
        "dx-combobox": IEditorViewModel;
        "dx-numeric": IEditorViewModel;
        "dxrd-colorpicker": IColorPickerEditorViewModel;
        "dx-collectioneditor": {
            data: DevExpress.Analytics.Widgets.Internal.ICollectionEditorViewModel;
            contentTemplate: string;
        };
        "dx-designer": any;
    };
    export interface IEditorValidatorMutableViewModel extends IEditorViewModel {
        showClearButton: boolean;
    }
    export class EditorValidatorMutable extends Editor {
        constructor(...args: ConstructorParameters<typeof Editor>);
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<EditorValidatorMutable>): void;
        createViewModel(): IEditorValidatorMutableViewModel;
        updateViewModel(args: any): void;
        get nullable(): boolean;
        validationRulesMutable: Array<DevExpress.common.ValidationRule>;
        showClearButton: boolean;
    }
    export class GuidEditor extends EditorValidatorMutable {
        _getEditorValidationRules(): DevExpress.common.ValidationRule[];
    }
    export class BooleanEditor extends Editor {
        private _disposeLabelSubscription;
        private _checkBoxInitializedHandler;
        protected onInitialized(isFirstRender: boolean): void;
    }
    export interface ICriteriaStringEditorViewModel extends IEditorViewModel {
        displayNameProvider: DevExpress.Analytics.Utils.IDisplayNameProvider;
        fieldListProvider: DevExpress.Analytics.Utils.IItemsProvider;
        setFieldListProviderChangedEvent: (callback: (newValue: DevExpress.Analytics.Utils.IItemsProvider) => void) => () => void;
    }
    export class CriteriaStringEditor<TValue = string> extends Editor<TValue> {
        protected getFieldListProviderSource(): DevExpress.Analytics.Serializer.Native.IValueAccessor<IItemsProvider>;
        protected getDisplayNameProviderSource(): DevExpress.Analytics.Serializer.Native.IValueAccessor<IDisplayNameProvider>;
        protected getFieldListProvider(): DevExpress.Analytics.Utils.IItemsProvider;
        protected getDisplayNameProvider(): DevExpress.Analytics.Utils.IDisplayNameProvider;
        createViewModel(): ICriteriaStringEditorViewModel;
        private subscribeSource;
    }
    export interface IFieldListEditorViewModel<T = string> extends IEditorViewModel {
        path: string;
        getPath: () => string;
        getDataMember: () => T;
        treeListController: DevExpress.Analytics.Widgets.Internal.TreeListController;
        dataBindingsProvider: DevExpress.Analytics.Utils.IItemsProvider;
        $displayName: string;
    }
    export class FieldListEditor<TValue = string, TModel extends DevExpress.Analytics.Internal.IControlPropertiesModel = DevExpress.Analytics.Internal.IControlPropertiesModel> extends Editor<TValue, TModel> {
        protected updateDisplayNameWithProvider(): void;
        protected getDisplayName(dataMember: string, dataSource?: object): ReturnType<typeof DevExpress.Analytics.Widgets.Internal.getDisplayName>;
        createViewModel(): IEditorViewModel;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FieldListEditor<TValue, TModel>>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FieldListEditor<TValue, TModel>>): void;
        onInitialized(isFirstRender: boolean): void;
        constructor(info: DevExpress.Analytics.Utils.ISerializationInfo, options: IObjectPropertyOptions);
        getTreeListController(): DevExpress.Analytics.Widgets.Internal.TreeListController;
        readonly path: string;
        $displayName: string;
        treeListController: DevExpress.Analytics.Widgets.Internal.TreeListController;
        dataBindingsProvider: DevExpress.Analytics.Utils.IItemsProvider;
    }
    export class DataMemberEditor extends FieldListEditor {
        constructor(info: DevExpress.Analytics.Utils.ISerializationInfo, options: IObjectPropertyOptions);
        getTreeListController(): DevExpress.Analytics.Widgets.Internal.DataMemberTreeListController;
    }
    export interface IDateTimeOffsetEditorViewModel extends IEditorValidatorMutableViewModel {
        parts: DevExpress.Analytics.Widgets.Internal.IDateTimeOffsetPartsViewModel;
    }
    export class DateTimeOffsetEditor extends RequiredNullableEditor {
        private parts;
        constructor(...args: ConstructorParameters<typeof Editor>);
        createViewModel(): IDateTimeOffsetEditorViewModel;
    }
    export type IExpressionEditorStringViewModel = ICriteriaStringEditorViewModel;
    export class ExpressionStringEditor<TValue = string> extends CriteriaStringEditor<TValue> {
    }
    export const ExpressionEditorWordWrapModeEnabled: DevExpress.Analytics.Internal.IGlobalSubscribableValue<boolean>;
    export interface IExpressionOptions {
        value: string;
        path?: string;
        fieldName?: string;
        theme?: string;
        patchFieldName?: (fieldName: string) => string;
        functions?: Array<DevExpress.Analytics.Widgets.Internal.IExpressionEditorFunction>;
        rootItems?: Array<DevExpress.Analytics.Widgets.Internal.ICompletionRootItem>;
        customizeCategories?: (sender: any, categories: any, dblclick?: any) => void;
        customizeContext?: (context: DevExpress.Analytics.Widgets.Internal.ICriteriaEditorContext) => void;
        validate?: (criteria: DevExpress.Analytics.Criteria.CriteriaOperator) => boolean;
        isValid?: boolean;
        warningMessage?: string;
        onHiding?: (e: any) => void;
        onShowing?: (e: any) => void;
        onContentReady?: (e: any) => void;
    }
    export interface IExpressionEditorViewModel extends ICriteriaEditorViewModel {
        title: () => string;
        displayValue: string;
        onDisplayValueChanged: (e: {
            value: string;
        }) => void;
        disabled: boolean;
        modelValueValid: boolean;
        modelValueWarning: string;
        editorInputId: string;
        isValid: boolean;
        setValid: (value: boolean) => void;
        textAreaValue: string;
        onTextAreaValueChanged: (e: {
            value: string;
        }) => void;
        textAreaValueSource: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>;
        setEditorContainer: (editor: unknown) => void;
        theme: string;
        aceOptions: object;
        additionalOptions: object;
        callbacks: object;
        languageHelper: object;
        resizeHelper: DevExpress.Analytics.Widgets.Internal.ResizeHelper;
        tools: DevExpress.Analytics.Widgets.Internal.IExpressionEditorToolsViewModel;
        getPopupContainer: (element: HTMLElement) => HTMLElement;
        onShown: () => void;
        onShowing: (e: {
            component: any;
            element: HTMLElement;
        }) => void;
        onHiding: (e: {
            component: any;
            element: HTMLElement;
        }) => void;
        onContentReady: (e: {
            component: any;
            element: HTMLElement;
        }) => void;
        setCriteriaValue: (value: string) => void;
        getEditorContext: () => DevExpress.Analytics.Widgets.Internal.ICriteriaEditorContext;
    }
    export function getNotValidRange(value: string, errorMessage: string): {
        start: number;
        end: number;
    };
    export class ExpressionEditor<TViewModel extends IExpressionEditorViewModel = IExpressionEditorViewModel> extends CriteriaEditorModelBase<TViewModel> {
        private _displayNameProvider?;
        dispose(): void;
        private _getTextArea;
        private _updateTextAreaValue;
        private _updateAceValue;
        private _updateValue;
        private patchFieldName;
        private _parametersPutSelectionHandler;
        private _fieldsPutSelectionHandler;
        private _createToolsOptions;
        private _parametersCustomFilter;
        private _optionsSourceList;
        private _readPath;
        constructor(options: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IExpressionOptions>, fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, disabled?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<boolean>, rtl?: boolean, _displayNameProvider?: DevExpress.Analytics.Utils.IDisplayNameProvider, editorInputId?: string);
        options: IExpressionOptions;
        displayValue: string;
        save(sender?: any): void;
        displayExpressionConverter: DevExpress.Analytics.Internal.DisplayExpressionConverter;
        tools: DevExpress.Analytics.Widgets.Internal.Tools;
        title: () => string;
        value: string;
        textAreaValue: string;
        convertedValue: string;
        theme: string;
        languageHelper: {
            getLanguageMode: () => string;
            createCompleters: (editor: any, bindingContext: any, viewModel: any) => DevExpress.Analytics.Widgets.Internal.CodeCompletor[];
        };
        aceOptions: {
            showLineNumbers: boolean;
            showPrintMargin: boolean;
            enableBasicAutocompletion: boolean;
            enableLiveAutocompletion: boolean;
            showFoldWidgets: boolean;
            highlightActiveLine: boolean;
        };
        additionalOptions: {
            onChange: (session: {
                clearAnnotations: () => void;
                getValue: () => string;
                setAnnotations: (any: any) => void;
            }) => void;
            setUseWrapMode: boolean;
        };
        callbacks: {
            focus: () => any;
        };
        resizeHelper: DevExpress.Analytics.Widgets.Internal.ResizeHelper;
        editorInputId: string;
        fieldListProvider: DevExpress.Analytics.Utils.IItemsProvider;
        parametersTreeListController: DevExpress.Analytics.Widgets.Internal.ExpressionEditorParametersTreeListController;
        isValid: boolean;
        rtl: boolean;
        modelValueValid: boolean;
        modelValueWarning: string;
        disabled: boolean;
        onShown(): void;
        onHiding(e: {
            component: any;
            element: HTMLElement;
        }): void;
        onShowing(e: {
            component: any;
            element: HTMLElement;
        }): void;
        onContentReady(e: {
            component: any;
            element: HTMLElement;
        }): void;
        initDisplayValue(): void;
        getValue(): string;
        setCriteriaValue(value: string): void;
        private _validateEditorValue;
        getEditorContext(): DevExpress.Analytics.Widgets.Internal.ICriteriaEditorContext;
        validate: (value: any, sender?: any) => boolean;
        getPopupContainer: typeof DevExpress.Analytics.Internal.getParentContainer;
        private _textAreaValueAccessor;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ExpressionEditor<TViewModel>>): void;
        createViewModel(): TViewModel;
    }
    export class FilterEditorHelper {
        private static _customExpressions;
        static addCustomExpression: (customExpression: FilterEditorCustomOperator) => void;
        get _allFilterEditorOperators(): Array<DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator>;
        _getFilterEditorOperator(item: DevExpress.Analytics.Criteria.CriteriaOperator, items: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator[], reverse: boolean): DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator;
        private _initDisplayText;
        constructor(serializer?: DevExpress.Analytics.Widgets.Internal.FilterEditorSerializer);
        registrateOperator(specific: string, targetEnum: any, value: string, name: string, operatorType?: string, reverse?: boolean, localizationId?: string, insertVal?: string): void;
        rtl: boolean;
        private _readParameters;
        get parameters(): any[];
        setParameters(source: DevExpress.Analytics.Serializer.Native.MaybeAccessor<any[]> | (() => any[])): void;
        canSelectLists: boolean;
        canCreateParameters: boolean;
        canChoiceParameters: boolean;
        canChoiceProperty: boolean;
        serializer: DevExpress.Analytics.Widgets.Internal.FilterEditorSerializer;
        criteriaTreeValidator: DevExpress.Analytics.Widgets.Internal.CriteriaSurfaceValidator;
        filterEditorOperators: {
            _common: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator[];
            string: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator[];
            guid: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator[];
            integer: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator[];
            float: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator[];
            datetime: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator[];
            datetimeoffset: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator[];
            date: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator[];
            time: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator[];
            list: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator[];
            group: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator[];
            bool: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator[];
            custom: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator[];
            enum: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator[];
        };
        onChange: () => void;
        onEditorFocusOut: (criteria: DevExpress.Analytics.Criteria.CriteriaOperator) => void;
        onSave: (criteria: string) => void;
        onClosing: () => void;
        handlers: {
            create: (criteria: any, popupService: any) => {
                data: DevExpress.Analytics.Widgets.Internal.FilterEditorAddOn;
                templateName: string;
            };
            change: (criteria: any, popupService: any) => {
                data: DevExpress.Analytics.Widgets.Internal.FilterEditorAddOn;
                templateName: string;
            };
            changeProperty: (criteria: any, popupService: any) => {
                data: DevExpress.Analytics.Widgets.Internal.FilterEditorAddOn;
                templateName: string;
            };
            changeValueType: (criteria: any, popupService: any) => {
                data: DevExpress.Analytics.Widgets.Internal.FilterEditorAddOn;
                templateName: string;
            };
            changeParameter: (criteria: any, popupService: any) => {
                data: DevExpress.Analytics.Widgets.Internal.FilterEditorAddOn;
                templateName: string;
            };
        };
        generateTreelistOptions(fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, path: string, selectedPath: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>): IFilterEditorTreeListOptions;
        mapper: {
            aggregate: typeof DevExpress.Analytics.Widgets.Filtering.AggregateOperandSurface;
            property: typeof DevExpress.Analytics.Widgets.Filtering.OperandPropertySurface;
            parameter: typeof DevExpress.Analytics.Widgets.Filtering.OperandParameterSurface;
            value: typeof DevExpress.Analytics.Widgets.Filtering.OperandValueSurface;
            group: typeof DevExpress.Analytics.Widgets.Filtering.GroupOperandSurface;
            between: typeof DevExpress.Analytics.Widgets.Filtering.BetweenOperandSurface;
            binary: typeof DevExpress.Analytics.Widgets.Filtering.BinaryOperandSurface;
            function: typeof DevExpress.Analytics.Widgets.Filtering.FunctionOperandSurface;
            in: typeof DevExpress.Analytics.Widgets.Filtering.InOperandSurface;
            unary: typeof DevExpress.Analytics.Widgets.Filtering.UnaryOperandSurface;
            default: typeof DevExpress.Analytics.Widgets.Filtering.CriteriaOperatorSurface;
        };
        aceTheme: string;
        getDisplayPropertyName: (path: string, name: string) => DevExpress.Analytics.Internal.DxPromise<string>;
    }
    export interface IFilterEditorTreeListOptions extends ITreeListOptions {
        treeListController: DevExpress.Analytics.Widgets.Internal.FilterEditorTreeListController;
    }
    interface FilterEditorCustomOperator {
        description: string;
        category: string;
        name: string;
        localizationId: string;
    }
    export const DefaultFilterEditorHelper: DevExpress.Analytics.Internal.IGlobalSubscribableValue<any>;
    export function _setDefaultFilterEditorHelper(helperType: any | FilterEditorHelper): void;
    export {};
    export interface IFilterEditorOptions {
        value: string;
        path: string;
        helper?: FilterEditorHelper;
        itemsProvider?: DevExpress.Analytics.Utils.IItemsProvider;
        disabled?: boolean;
        title?: string;
    }
    export type AdvancedModePosition = "TopRight" | "TopLeft" | "BottomRight" | "BottomLeft";
    export interface IFilterEditorPlainOptions extends IFilterEditorOptions {
        advancedModePosition: AdvancedModePosition;
        realTimeUpdate: boolean;
    }
    export class FilterStringOptions extends BaseEmptyModel implements IFilterEditorOptions {
        constructor(filterString?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>, dataMember?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>, disabled?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<boolean>, title?: {
            text: string;
            localizationId?: string;
        });
        setParametersSource(read: () => unknown[]): void;
        popupContainer: string;
        itemsProvider: any;
        disabled: boolean;
        resetValue: () => void;
        helper: FilterEditorHelper;
        value: string;
        path: string;
        title: string;
    }
    export class FilterStringPlainOptions extends FilterStringOptions implements IFilterEditorPlainOptions {
        realTimeUpdate: boolean;
        advancedModePosition: AdvancedModePosition;
    }
    export interface IFilterStringEditorViewModel extends ICriteriaStringEditorViewModel {
        getDisplayNameByPath: (path: string, name: string) => DevExpress.Analytics.Internal.DxPromise<string>;
        aiExpressionGenerator: IAIExpressionGeneratorViewModel;
    }
    export class FilterStringEditor extends CriteriaStringEditor {
        createViewModel(): IFilterStringEditorViewModel;
    }
    export class FilterStringGroupEditor extends FilterStringEditor {
        rootContext: DevExpress.QueryBuilder.Internal.QueryBuilderRootModel;
        protected getFieldListProviderSource(): DevExpress.Analytics.Serializer.Native.IValueAccessor<IItemsProvider>;
    }
    export const registerDesignerEditors: () => void;
    export type AccordionOptions = {
        collapsed: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        timeout?: number;
        alwaysShow?: boolean;
    };
    export function InitAccordion(element: HTMLElement, options: AccordionOptions): () => void;
    export interface IUndoEditorViewModel extends IEditorViewModel {
        undoValue: any;
    }
    export class UndoEditor<TValue = unknown, TModel extends DevExpress.Analytics.Internal.IControlPropertiesModel = DevExpress.Analytics.Internal.IControlPropertiesModel> extends Editor<TValue, TModel> {
        undoValue: typeof this.value;
        constructor(modelPropertyInfo: DevExpress.Analytics.Utils.ISerializationInfo, options: IObjectPropertyOptions);
        private _onUndoValueChanged;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<UndoEditor<TValue, TModel>>): void;
        createViewModel(): IUndoEditorViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<UndoEditor<TValue, TModel>>): void;
    }
    export type FontModificatorName = "bold" | "italic" | "underline" | "strikeout";
    export interface IFontModificatorsEditorViewModel extends IEditorViewModel {
        bold: boolean;
        italic: boolean;
        underline: boolean;
        strikeout: boolean;
        boldHasExpression: boolean;
        italicHasExpression: boolean;
        underlineHasExpression: boolean;
        strikeoutHasExpression: boolean;
        toggle: (name: FontModificatorName) => void;
    }
    export class FontModificatorsEditor extends Editor<DevExpress.Analytics.Widgets.Internal.FontModificatorsModel> {
        constructor(...args: ConstructorParameters<typeof Editor>);
        createViewModel(): IFontModificatorsEditorViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FontModificatorsEditor>): void;
        readonly bold: boolean;
        readonly italic: boolean;
        readonly underline: boolean;
        readonly strikeout: boolean;
        readonly boldHasExpression: boolean;
        readonly italicHasExpression: boolean;
        readonly underlineHasExpression: boolean;
        readonly strikeoutHasExpression: boolean;
    }
    export class FontEditor<TModel extends DevExpress.Analytics.Widgets.Internal.FontModel = DevExpress.Analytics.Widgets.Internal.FontModel> extends PropertyGridEditorSimple<string, TModel> {
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FontEditor<TModel>>): void;
        protected getTargetModel(): TModel;
        protected getEditorInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
    }
    export const registerBaseEditors: () => void;
    export {};
    export interface IExpressionEditorBindingOptions {
        options: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IExpressionOptions>;
        fieldListProvider?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>;
        displayNameProvider?: DevExpress.Analytics.Utils.IDisplayNameProvider;
        editorTemplateName?: string;
        wrapper?: {
            setEditor: (value: unknown) => void;
        };
        onInitialized?: (args: {
            element: HTMLElement;
        }) => void;
        popupVisible?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<boolean>;
        disabled?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<boolean>;
    }
    export interface IFilterEditorAddon {
        data: DevExpress.Analytics.Widgets.Internal.FilterEditorAddOn;
        templateName: string;
    }
    export interface IFilterEditorViewModel extends ICriteriaEditorViewModel {
        disabled: boolean;
        title: string;
        editorInputId: string;
        rtl: boolean;
        helper: FilterEditorHelper;
        popupService: DevExpress.Analytics.Internal.IPopupServiceViewModel;
        modelDisplayValue: string;
        onModelDisplayValueChanged: (e: {
            value: string;
        }) => void;
        modelValueIsValid: boolean;
        displayValue: string;
        displayValueSource: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>;
        isValid: boolean;
        onInput: (sender: unknown, e: unknown) => void;
        cacheElement: (element: HTMLElement) => void;
        setEditorContainer: (editor: unknown) => void;
        textFocused: boolean;
        textVisible: boolean;
        aceOptions: object;
        additionalOptions: object;
        languageHelper: object;
        advancedMode: boolean;
        advancedModeRequest: boolean;
        onAdvancedModeRequestChanged: (e: {
            value: boolean;
        }) => void;
        advancedModeText: string;
        requestAdvancedMode: () => void;
        advancedModeTop: () => boolean;
        getTextCssClasses: () => object;
        getCheckBoxStyles: () => object;
        getContentStyles: () => object;
        operandSurface: DevExpress.Analytics.Widgets.Filtering.ICriteriaOperatorSurfaceViewModel;
        isSurfaceValid: boolean;
        invalidMessage: () => string;
        aiFilterGenerator: IAIExpressionGeneratorViewModel;
        focusText: () => void;
        getPopupContainer: (element: HTMLElement) => HTMLElement;
        createAddButton: (criteria: DevExpress.Analytics.Widgets.Filtering.ICriteriaOperatorSurfaceViewModel) => IFilterEditorAddon;
        createChangeType: (criteria: DevExpress.Analytics.Widgets.Filtering.ICriteriaOperatorSurfaceViewModel) => IFilterEditorAddon;
        createChangeProperty: (criteria: DevExpress.Analytics.Widgets.Filtering.ICriteriaOperatorSurfaceViewModel) => IFilterEditorAddon;
        createChangeParameter: (criteria: DevExpress.Analytics.Widgets.Filtering.ICriteriaOperatorSurfaceViewModel) => IFilterEditorAddon;
        createChangeValueType: (criteria: DevExpress.Analytics.Widgets.Filtering.ICriteriaOperatorSurfaceViewModel) => IFilterEditorAddon;
    }
    export class FilterEditor<TViewModel extends IFilterEditorViewModel = IFilterEditorViewModel> extends CriteriaEditorModelBase<TViewModel> {
        private _displayNameProvider?;
        private _generateOperand;
        private _generateSurface;
        private _validateValue;
        constructor(options: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IFilterEditorOptions>, fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, rtl?: boolean, _displayNameProvider?: DevExpress.Analytics.Utils.IDisplayNameProvider, editorInputId?: string);
        saveStateSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        private _optionsSourceList;
        private _isSurfaceValid;
        private _convertToDisplay;
        private _onPopupVisibleChanged;
        options: IFilterEditorOptions;
        canSave(): boolean;
        initializeInnerValue(): void;
        save(): void;
        change(type: any, surface: any): void;
        helper: FilterEditorHelper;
        path: string;
        displayValue: string;
        setDisplayValue(newValue: string): void;
        modelDisplayValue: string;
        setModelDisplayValue(newValue: string): void;
        editorInputId: string;
        dispose(): void;
        onInput(s: any, e: any): void;
        onFocus(): void;
        onBlur(): void;
        cacheElement(element: HTMLElement): void;
        updateCriteria(): void;
        onValueChange(value: any): void;
        focusText(): void;
        setCriteriaValue(value: string): void;
        getEditorContext(): DevExpress.Analytics.Widgets.Internal.ICriteriaEditorContext;
        languageHelper: {
            getLanguageMode: () => string;
            createCompleters: (editor: any, bindingContext: any, viewModel: any) => DevExpress.Analytics.Widgets.Internal.FilterEditorCodeCompletor[];
        };
        aceOptions: {
            showLineNumbers: boolean;
            showPrintMargin: boolean;
            enableBasicAutocompletion: boolean;
            enableLiveAutocompletion: boolean;
            showGutter: boolean;
        };
        additionalOptions: {
            onChange: (session: any) => void;
            changeTimeout: number;
            setUseWrapMode: boolean;
            onFocus: (_: any) => void;
            onBlur: (_: any) => void;
        };
        getPopupContainer: (el: any) => HTMLElement;
        timeout: any;
        animationTimeout: any;
        advancedMode: boolean;
        advancedModeRequest: boolean;
        private _applyAdvancedMode;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FilterEditor<TViewModel>>): void;
        invalidMessage: () => string;
        advancedModeText: string;
        disabled: boolean;
        title: string;
        modelValueIsValid: boolean;
        isSurfaceValid: boolean;
        displayExpressionConverter: DevExpress.Analytics.Internal.DisplayExpressionConverter;
        isValid: boolean;
        textFocused: boolean;
        textVisible: boolean;
        convertedValue: string;
        convertedModelValue: string;
        fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>;
        aiFilterGenerator: IAIExpressionGeneratorViewModel;
        createAddButton: (criteria: any) => IFilterEditorAddon;
        createChangeType: (criteria: any) => IFilterEditorAddon;
        createChangeProperty: (criteria: any) => IFilterEditorAddon;
        createChangeParameter: (criteria: any) => IFilterEditorAddon;
        createChangeValueType: (criteria: any) => IFilterEditorAddon;
        operandSurface: DevExpress.Analytics.Widgets.Filtering.CriteriaOperatorSurface<CriteriaOperator>;
        operand: any;
        popupService: DevExpress.Analytics.Internal.PopupService;
        rtl: boolean;
        getTextCssClasses(): {
            advanced: boolean;
            "dx-filtereditor-text-container-bottom": boolean;
            "dx-filtereditor-text-container-top": boolean;
        };
        getCheckBoxStyles(): {};
        getContentStyles(): {
            pointerEvents: string;
        };
        advancedModeTop: () => boolean;
        advancedModeLeft: () => boolean;
        advancedModePosition: AdvancedModePosition;
        protected getButtonItems(): unknown[];
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FilterEditor<TViewModel>>): void;
        createViewModel(): TViewModel;
    }
    export class FilterEditorPlain extends FilterEditor {
        private element;
        constructor(element: Element, options: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IFilterEditorPlainOptions>, fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, rtl?: boolean, _displayNameProvider?: DevExpress.Analytics.Utils.IDisplayNameProvider);
        private get _realTimeUpdate();
        initializeInnerValue(): void;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FilterEditorPlain>): void;
        private _updateCriteriaLater;
    }
    export interface IPatternItem {
        name: string;
        canRemove: boolean;
    }
    export interface IFormatStringEditorActions {
        updatePreview?: (value: string, category: string, pattern: string) => DevExpress.Analytics.Internal.DxPromise<_IFormatStringEditorPreviewResponse>;
        saveCustomPattern?: (category: string, pattern: string) => DevExpress.Analytics.Internal.DxPromise<boolean>;
        removeCustomPattern?: (category: string, pattern: string) => DevExpress.Analytics.Internal.DxPromise<boolean>;
    }
    export interface _IFormatStringEditorPreviewResponse {
        Result?: string;
        IsError?: boolean;
    }
    export interface IFormatStringEditorViewModel extends IViewModel {
        value: string;
        onValueChanged: (e: {
            value: string;
        }) => void;
        disabled: boolean;
        popupVisible: boolean;
        setPopupVisible: (newValue: boolean) => void;
        onHidingHandler: () => void;
        buttonItems: unknown[];
        types: IPatternItem[];
        selectedTypes: IPatternItem[];
        setType: (e: {
            itemData: IPatternItem;
        }) => void;
        patternList: IPatternItem[];
        selectedFormats: IPatternItem[];
        setFormat: (e: {
            itemData: IPatternItem;
        }) => void;
        addCustomFormat: () => void;
        removeCustomFormat: (data: IPatternItem) => void;
        canAddCustomFormat: boolean;
        formatResult: string;
        formatPrefix: string;
        formatSuffix: string;
        updateInputText: (propertyName: string, componentInstance: {
            option: (name: string) => string;
        }) => void;
        previewString: string;
        isGeneralType: boolean;
        getDisplayText: (key: string) => string;
        getPopupContainer: (element: HTMLElement) => HTMLElement;
    }
    export class FormatStringEditor extends BaseRenderingModel<IFormatStringEditorViewModel> {
        private _value;
        private _disabled?;
        popupContainer: string;
        deferredUpdateViewModel(): boolean;
        private _standardPatternSource;
        private _customPatternSource;
        private _lastUpdatePreviewPromise;
        private _timeout;
        private okAction;
        private _convertArray;
        private _convertTypes;
        private _scrollToBottom;
        private _updateFormatList;
        private _updateSelection;
        private _setPreviewString;
        private _setErrorMessage;
        private _updatePreview;
        private _getGeneralPreview;
        private _wrapFormat;
        private _updateCanAddCustomFormat;
        private _initEditor;
        constructor(_value: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>, _disabled?: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>, defaultPatterns?: {
            [key: string]: DevExpress.Analytics.Widgets.Internal.IStandardPattern;
        }, customPatterns?: {
            [key: string]: Array<string>;
        }, actions?: IFormatStringEditorActions, popupContainer?: string);
        get value(): string;
        get disabled(): boolean;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FormatStringEditor>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FormatStringEditor>): void;
        private _publish;
        createViewModel(): IFormatStringEditorViewModel;
        updateInputText(propertyName: string, componentInstance: any): void;
        updatePreview(value: string, category: string, pattern: string): DevExpress.Analytics.Internal.DxPromise<_IFormatStringEditorPreviewResponse>;
        get buttonItems(): Array<any>;
        get customPatterns(): string[];
        get isGeneralType(): boolean;
        getDisplayText(key: any): string;
        getPopupContainer(el: any): HTMLElement;
        currentType: string;
        isDisabled: boolean;
        patternList: IPatternItem[];
        canAddCustomFormat: boolean;
        formatPrefix: string;
        formatSuffix: string;
        previewString: string;
        formatResult: string;
        selectedFormats: IPatternItem[];
        selectedTypes: IPatternItem[];
        popupVisible: boolean;
        setType: (e: {
            itemData: IPatternItem;
        }) => void;
        setFormat: (e: {
            itemData: IPatternItem;
        }) => void;
        types: Array<IPatternItem>;
        addCustomFormat: () => void;
        removeCustomFormat: (e: any) => void;
        popupService: DevExpress.Analytics.Internal.PopupService;
        localizationIdMap: {
            [key: string]: DevExpress.Analytics.Internal.ILocalizationInfo;
        };
    }
    export interface IFormatEditorBindingOptions {
        value: string | DevExpress.Analytics.Serializer.Native.IValueAccessor<string>;
        disabled?: boolean | DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        standardPatterns?: {
            [key: string]: DevExpress.Analytics.Widgets.Internal.IStandardPattern;
        };
        customPatterns?: {
            [key: string]: Array<string>;
        };
        actions?: IFormatStringEditorActions;
        popupContainer?: string;
    }
}
declare module DevExpress.Analytics.Widgets.Internal {
    import ValidationRule = DevExpress.common.ValidationRule;
    import SearchMode = DevExpress.Analytics.Internal.SearchMode;
    import ChangeSignal = DevExpress.Analytics.Serializer.Native.ChangeSignal;
    import IDataMemberInfo = DevExpress.Analytics.Utils.IDataMemberInfo;
    import IAction = DevExpress.Analytics.Utils.IAction;
    import BaseEmptyModel = DevExpress.Analytics.Serializer.Native.BaseEmptyModel;
    import IValueAccessor = DevExpress.Analytics.Serializer.Native.IValueAccessor;
    import MaybeAccessor = DevExpress.Analytics.Serializer.Native.MaybeAccessor;
    import CodeResolver = DevExpress.Analytics.Internal.CodeResolver;
    import ActionListsBase = DevExpress.Analytics.Internal.ActionListsBase;
    import IActionViewModel = DevExpress.Analytics.Utils.IActionViewModel;
    import IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel;
    import DragDropHandler = DevExpress.Analytics.Internal.DragDropHandler;
    import ArrayPropertyChangedEventArgs = DevExpress.Analytics.Serializer.Native.ArrayPropertyChangedEventArgs;
    import PropertyChangedEventArgs = DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs;
    import ISearchOptions = DevExpress.Analytics.Internal.ISearchOptions;
    import IItemsProvider = DevExpress.Analytics.Utils.IItemsProvider;
    import BaseModel = DevExpress.Analytics.Serializer.Native.BaseModel;
    import BaseRenderingModel = DevExpress.Analytics.Serializer.Native.BaseRenderingModel;
    import DxPromise = DevExpress.Analytics.Internal.DxPromise;
    import DerivedSource = DevExpress.Analytics.Serializer.Native.DerivedSource;
    import IUndoEngine = DevExpress.Analytics.Internal.IUndoEngine;
    import ILocalizationInfo = DevExpress.Analytics.Internal.ILocalizationInfo;
    import ISerializationInfo = DevExpress.Analytics.Utils.ISerializationInfo;
    import ListKeyboardHelper = DevExpress.Analytics.Internal.ListKeyboardHelper;
    import Editor = DevExpress.Analytics.Widgets.Editor;
    import ICollapsedViewModel = DevExpress.Analytics.Widgets.ICollapsedViewModel;
    import IEditorViewModel = DevExpress.Analytics.Widgets.IEditorViewModel;
    import IObjectPropertiesViewModel = DevExpress.Analytics.Widgets.IObjectPropertiesViewModel;
    import editor_template = DevExpress.Analytics.Internal.editor_template;
    import AccordionKeyboardHelper = DevExpress.Analytics.Internal.AccordionKeyboardHelper;
    import PropertiesAccessibilityProvider = DevExpress.Analytics.Internal.PropertiesAccessibilityProvider;
    import DesignerRootModel = DevExpress.Analytics.Internal.DesignerRootModel;
    import IDisplayNameProvider = DevExpress.Analytics.Utils.IDisplayNameProvider;
    import dxDropDownBox = DevExpress.ui.dxDropDownBox;
    import EditorValidatorMutable = DevExpress.Analytics.Widgets.EditorValidatorMutable;
    import DotnetTypes = DevExpress.Analytics.Internal.DotnetTypes;
    import DateTimeOffsetForm = DevExpress.Analytics.Internal.DateTimeOffsetForm;
    import DateBoxProperties = DevExpress.ui.dxDateBox.Properties;
    import SelectBoxProperties = DevExpress.ui.dxSelectBox.Properties;
    import IExpressionOptions = DevExpress.Analytics.Widgets.IExpressionOptions;
    import Disposable = DevExpress.Analytics.Utils.Disposable;
    import GroupOperator = DevExpress.Analytics.Criteria.GroupOperator;
    import CriteriaOperator = DevExpress.Analytics.Criteria.CriteriaOperator;
    import AggregateOperand = DevExpress.Analytics.Criteria.AggregateOperand;
    import OperandProperty = DevExpress.Analytics.Criteria.OperandProperty;
    import OperandValue = DevExpress.Analytics.Criteria.OperandValue;
    import OperandParameter = DevExpress.Analytics.Criteria.OperandParameter;
    import BetweenOperator = DevExpress.Analytics.Criteria.BetweenOperator;
    import InOperator = DevExpress.Analytics.Criteria.InOperator;
    import BinaryOperator = DevExpress.Analytics.Criteria.BinaryOperator;
    import UnaryOperator = DevExpress.Analytics.Criteria.UnaryOperator;
    import FunctionOperator = DevExpress.Analytics.Criteria.FunctionOperator;
    import ISize = DevExpress.Analytics.Elements.ISize;
    import IResizableOptions = DevExpress.Analytics.Internal.IResizableOptions;
    import PopupService = DevExpress.Analytics.Internal.PopupService;
    import ICriteriaOperatorSurfaceViewModel = DevExpress.Analytics.Widgets.Filtering.ICriteriaOperatorSurfaceViewModel;
    import BinaryOperatorType = DevExpress.Analytics.Criteria.BinaryOperatorType;
    import FunctionOperatorType = DevExpress.Analytics.Criteria.FunctionOperatorType;
    import GroupOperatorType = DevExpress.Analytics.Criteria.GroupOperatorType;
    import UnaryOperatorType = DevExpress.Analytics.Criteria.UnaryOperatorType;
    import EditorWithIcons = DevExpress.Analytics.Internal.EditorWithIcons;
    import dxTextBox = DevExpress.ui.dxTextBox;
    import TextBoxProperties = DevExpress.ui.dxTextBox.Properties;
    import IJQueryWrapper = DevExpress.Analytics.Internal.IJQueryWrapper;
    import IFileUploadResult = DevExpress.Analytics.Internal.IFileUploadResult;
    import dxPopup = DevExpress.ui.dxPopup;
    import ContentReadyEvent = DevExpress.ui.dxPopup.ContentReadyEvent;
    import PopupProperties = DevExpress.ui.dxPopup.Properties;
    import DragHelperContent = DevExpress.Analytics.Internal.DragHelperContent;
    export const propertiesGridEditorsPaddingLeft: DevExpress.Analytics.Internal.IGlobalSubscribableValue<number>;
    export const defaultFontSerialization: DevExpress.Analytics.Internal.IGlobalSubscribableValue<string>;
    export function validateGuid(guid: any): boolean;
    export function validateNullableGuid(guid: any): boolean;
    export function createGuidValidationRules(): Array<DevExpress.common.ValidationRule>;
    export function createGuidRequiredValidationRules(): Array<DevExpress.common.ValidationRule>;
    export function createRequiredValidationRules(): Array<DevExpress.common.ValidationRule>;
    export class SvgTemplateSource {
        private _data;
        private _templates;
        constructor(template: string, _data: {
            [key: string]: any;
        }, _templates: {
            [key: string]: any;
        });
        templateName: any;
        data(key: any, value?: any): any;
        text(value?: any): any;
    }
    export class SvgTemplatesEngine {
        private static _instance;
        private _data;
        private _templates;
        private _hasTemplate;
        constructor();
        private static get Instance();
        static get templates(): {
            [key: string]: string;
        };
        static addTemplate(templateName: string, templateMarkup: string): void;
        static addTemplates(templates: {
            [key: string]: string;
        }): void;
        static extendTemplates(templates: {
            [key: string]: string;
        }): void;
        static getExistingTemplate(name: string, findEverywhere?: boolean): string;
    }
    export class ValueEditorHelper {
        private static _getCharFromKeyCode;
        private static _getCaretPosition;
        static editors: {
            integer: {
                regExpEditing: RegExp;
            };
            float: {
                regExpEditing: RegExp;
            };
            "System.Byte": {
                regExpEditing: RegExp;
                minValue: any;
                maxValue: string;
            };
            "System.SByte": {
                regExpEditing: RegExp;
                minValue: string;
                maxValue: string;
            };
            "System.Int16": {
                regExpEditing: RegExp;
                minValue: string;
                maxValue: string;
            };
            "System.UInt16": {
                regExpEditing: RegExp;
                minValue: any;
                maxValue: string;
            };
            "System.Int32": {
                regExpEditing: RegExp;
                minValue: string;
                maxValue: string;
            };
            "System.UInt32": {
                regExpEditing: RegExp;
                minValue: any;
                maxValue: string;
            };
            "System.Int64": {
                regExpEditing: RegExp;
                minValue: string;
                maxValue: string;
            };
            "System.UInt64": {
                regExpEditing: RegExp;
                minValue: any;
                maxValue: string;
            };
            "System.Single": {
                regExpEditing: RegExp;
                minValue: string;
                maxValue: string;
            };
            "System.Double": {
                regExpEditing: RegExp;
                minValue: string;
                maxValue: string;
            };
            "System.Decimal": {
                regExpEditing: RegExp;
                minValue: string;
                maxValue: string;
            };
            "System.DateTime": {
                type: string;
            };
            "System.DateOnly": {
                type: string;
            };
            "System.TimeOnly": {
                type: string;
            };
        };
        private static _validate;
        static validateWidgetValue(e: any, validate: (value: string) => boolean, defaultVal: string): void;
        static getNumberEditorOptions(id: string, specifics: string, extendOptions?: {}, nullable?: boolean): any;
        static getValueEditorOptions(regExpEditing: RegExp, validate: (value: string) => boolean, defaultVal: string, extendOptions?: {}): any;
        static isValid(id: string, specifics: string, value: string): boolean;
        private static _invokeStandardHandler;
    }
    export class TreeListSearchOptions implements ITreeListSearchOptions {
        globalMatch: boolean;
        autoLoadItems: boolean;
        canUseRegex: boolean;
        caseSensitive: boolean;
        searchMode: DevExpress.Analytics.Internal.SearchMode;
        searchTimeout: number;
        searchExpr: string;
        searchBoxTemplate: string;
    }
    export interface ITreeListController {
        itemsFilter: (item: DevExpress.Analytics.Utils.IDataMemberInfo, path?: string, model?: TreeListItemModel) => boolean;
        hasItems: (item: DevExpress.Analytics.Utils.IDataMemberInfo) => boolean;
        canSelect: (value: TreeListItemModel) => boolean;
        select: (value: TreeListItemModel) => void;
        canMultiSelect?: (value: TreeListItemModel) => boolean;
        multiSelect?: (value: TreeListItemModel, isShiftPressed: boolean, isCtrlPressed: boolean) => void;
        getActions?: (item: TreeListItemModel) => DevExpress.Analytics.Utils.IAction[];
        itemsFilterChanged?: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        actionsChanged?: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        isDraggable?: (item: TreeListItemModel) => boolean;
        dblClickHandler?: (item: TreeListItemModel) => void;
        clickHandler?: (item: TreeListItemModel) => void;
        dragDropHandler?: any;
        root?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<TreeListRootItemModel>;
        selectedItems?: () => TreeListItemModel[];
        showIconsForChildItems?: (item?: TreeListItemModel) => boolean;
        textToSearch?: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>;
        searchEnabled?: boolean;
        searchOptions?: TreeListSearchOptions;
        dispose?: () => void;
    }
    export class TreeListController extends BaseEmptyModel implements ITreeListController {
        dispose(): void;
        itemsFilter(item: DevExpress.Analytics.Utils.IDataMemberInfo, path?: string): boolean;
        hasItems(item: DevExpress.Analytics.Utils.IDataMemberInfo): boolean;
        canSelect(value: TreeListItemModel): boolean;
        select(value: TreeListItemModel): void;
        isDraggable(item: TreeListItemModel): boolean;
        selectedItem: TreeListItemModel;
        itemsFilterChanged?: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        actionsChanged?: DevExpress.Analytics.Serializer.Native.ChangeSignal;
    }
    /// <reference types="jquery" />
    export interface ITreeListActionViewModel extends IActionViewModel {
        canAddItems?: boolean;
    }
    export class TreeListRowActionList extends ActionListsBase {
        private releases;
        subscribe<T, K extends keyof T>(model: T, propertyName: K, callback: (newValue?: T[K]) => void): void;
        createListViewModel(actions: DevExpress.Analytics.Utils.IAction[]): ITreeListActionViewModel[];
        private disposeAction;
        dispose(): void;
        private publishAction;
        private createOwnActionViewModel;
    }
    export const treeListEditAction: DevExpress.Analytics.Utils.IAction;
    export function getTreeListEditActionViewModel(): DevExpress.Analytics.Utils.IActionViewModel;
    export interface ITreeListItemViewModel extends IViewModel<TreeListItemModel> {
        events: {
            dblclick?: () => void;
            click?: () => void;
            mouseenter?: () => void;
            mouseleave?: () => void;
        };
        toggleCollapsed: (_?: any, event?: Event) => void;
        reverseCollapsed: () => void;
        collapsedAccessor: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        toggleSelected: (_?: any, event?: JQueryEventObject) => void;
        getSelectedItems: () => TreeListItemModel[];
        cssRules: {
            [key: string]: boolean;
        };
        padding: {
            [key: string]: number;
        };
        attr: {
            [key: string]: string | number;
        };
        hasItems: boolean;
        nodeImageClass: string;
        isDraggable: boolean;
        templates: {
            [key: string]: string;
        };
        parent: ITreeListItemViewModel;
        items: ITreeListItemViewModel[];
        data: DevExpress.Analytics.Utils.IDataMemberInfo;
        dataViewModel: unknown;
        visible: boolean;
        imageClassName: string;
        imageTemplateName: string;
        searchModel: {
            textToSearch: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>;
            searchEnabled: boolean;
            searchOptions: TreeListSearchOptions;
        };
        name: string;
        path: string;
        pathParts: string[];
        text: string;
        templateName: string;
        actions: ITreeListActionViewModel[];
        actionsTemplate: string;
        treeListEditAction: DevExpress.Analytics.Utils.IActionViewModel;
        hasContent: boolean;
        collapsed: boolean;
        showIcon: boolean;
        isHovered: boolean;
        isSelected: boolean;
        isMultiSelected: boolean;
        isLoading: boolean;
        resolver: DevExpress.Analytics.Internal.CodeResolver;
        dragDropHandler: DevExpress.Analytics.Internal.DragDropHandler;
    }
    export function updateTreeListItemViewModel(this: TreeListItemModel, args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<TreeListItemModel> | DevExpress.Analytics.Serializer.Native.ArrayPropertyChangedEventArgs<TreeListItemModel>): void;
    export function createTreeListItemViewModel(this: TreeListItemModel, base: ITreeListItemViewModel): ITreeListItemViewModel;
    export function createTreeListEllipsisButtonViewModel(this: TreeListEllipsisButton, base: ITreeListItemViewModel): ITreeListItemViewModel;
    /// <reference types="jquery" />
    export const maxSearchLevel: DevExpress.Analytics.Internal.IGlobalSubscribableValue<number>;
    export interface ITreeListSearchOptions extends ISearchOptions {
        searchTimeout?: number;
        searchExpr?: string;
        searchBoxTemplate?: string;
    }
    export class TreeListItemStore {
        private _itemStore;
        storeItem(item: TreeListItemModel): string;
        getItem(id: string): TreeListItemModel;
        removeItem(id: string): void;
    }
    export class TreeListItemFactory extends BaseModel implements ITreeListItemFactory {
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<TreeListItemFactory>): void;
        createRootItem(options: ITreeListOptions, path?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string | string[]>, onItemsVisibilityChanged?: () => void, rtl?: boolean): TreeListRootItemModel;
        createItem(options: ITreeListOptions, path?: string[], onItemsVisibilityChanged?: () => void, rtl?: boolean, resolver?: DevExpress.Analytics.Internal.CodeResolver): TreeListItemModel;
    }
    export let DefaultTreeListItemFactory: typeof TreeListItemFactory;
    export function setDefaultTreeListItemFactory(type: typeof DefaultTreeListItemFactory): void;
    export interface ITreeListItemFactory {
        createRootItem: (options: ITreeListOptions, path?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string[] | string>, onItemsVisibilityChanged?: any, rtl?: any) => TreeListRootItemModel;
        createItem: (options: ITreeListOptions, path?: string[], onItemsVisibilityChanged?: any, rtl?: any, resolver?: any) => TreeListItemModel;
    }
    export interface ITreeListOptions {
        itemsProvider: DevExpress.Analytics.Utils.IItemsProvider;
        selectedPath?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>;
        subscribeOnDataPropertyChanged?: (item: TreeListItemModel, propertyName: keyof DevExpress.Analytics.Utils.IDataMemberInfo, callback: () => void) => () => void;
        setTreeListChangedEvent?: (callback: (options: ITreeListOptions) => void) => () => void;
        treeListController: ITreeListController;
        templateName?: string;
        loadChildItemsForCollapsedNodes?: boolean;
        rtl?: boolean;
        path?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string | string[]>;
        onItemsVisibilityChanged?: () => void;
        expandRootItems?: boolean;
        pageSize?: number;
        templateHtml?: string;
        factory?: ITreeListItemFactory;
        store?: TreeListItemStore;
        onItemsChanged?: (items: TreeListItemModel[]) => void;
        onItemSelectedByPath?: (item: TreeListItemModel) => void;
    }
    export class TreeListEllipsisButton extends BaseRenderingModel<ITreeListItemViewModel> {
        private setMaxItemsCount;
        private getMaxItemsCount;
        padding: {
            [key: string]: number;
        };
        private pageSize;
        constructor(setMaxItemsCount: (value: number) => void, getMaxItemsCount: () => number, padding: {
            [key: string]: number;
        }, pageSize: number);
        createViewModel(): ITreeListItemViewModel;
        renderNext(): void;
    }
    export class TreeListItemModel extends BaseRenderingModel<ITreeListItemViewModel> {
        protected resolver: DevExpress.Analytics.Internal.CodeResolver;
        private _rtl;
        protected _factory: ITreeListItemFactory;
        private _pageSize;
        private _walkCallback;
        private _itemsSubscriptionDispose;
        private _pathSubscriptionDispose;
        private _dataSubscriptionsDispose;
        private _templateName;
        private _loadChildItemsForCollapsedNodes;
        private _subscribeOnDataProperty;
        private actionList;
        private _equal;
        private _treeListController;
        private _setSelectedPath;
        private _getIconName;
        _getImageClassName(): string;
        _getImageTemplateName(): string;
        _getNodeImageClassName(): string;
        _hasItems(): boolean;
        _getAttributes(): {
            [key: string]: string | number;
        };
        _getCssRules(): {
            [key: string]: boolean;
        };
        _isDraggable(): boolean;
        _isVisible(): boolean;
        private modelOf;
        private rememberCollapsed;
        private restoreCollapsed;
        private _createItemsObj;
        private _loadItems;
        private _nodeIsLocked;
        private _onItemsChangedCallback;
        private _onItemSelectedByPath;
        protected _onItemsChanged(): void;
        protected _getTemplateName(): string;
        _selectItem(itemPath: string): void;
        private _find;
        _getItemsWithLock(): DevExpress.Analytics.Internal.DxPromise<TreeListItemModel[]>;
        _getPadding(level: number): {
            [key: string]: number;
        };
        private _getLoadChildItemsForCollapsedNodes;
        _getSelectedItems(): TreeListItemModel[];
        private _getVisibleItems;
        private _updataParentItemsVisibilityCount;
        private _followControllerSignals;
        private _updateActions;
        getActionViewModels(): ITreeListActionViewModel[];
        private _updateFiltration;
        private _updateVisualProperties;
        private _updatePath;
        _getChildViewModels(): ITreeListItemViewModel[];
        _reverseCollapsed(): void;
        constructor(options: ITreeListOptions, path?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string | string[]>, onItemsVisibilityChanged?: () => any, rtl?: boolean, resolver?: DevExpress.Analytics.Internal.CodeResolver);
        itemsCollectionHasMutated(): void;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<TreeListItemModel>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<TreeListItemModel>): void;
        createViewModel(): ITreeListItemViewModel;
        dragDropHandler: any;
        _path: string[];
        _onItemsVisibilityChanged: () => void;
        _showIcon: boolean;
        parent: TreeListItemModel;
        parentViewModel: ITreeListItemViewModel;
        visibleItems: TreeListItemModel[];
        imageClassName: string;
        showIcon: boolean;
        imageTemplateName: string;
        items: Array<TreeListItemModel>;
        actions: DevExpress.Analytics.Utils.IAction[];
        maxItemsCount: number;
        visibleItemsCount: number;
        collapsed: boolean;
        isLoaded: boolean;
        isLoading: boolean;
        hasItems: boolean;
        isSelected: boolean;
        isMultiSelected: boolean;
        isHovered: boolean;
        data: DevExpress.Analytics.Utils.IDataMemberInfo;
        visible: boolean;
        isFiltred: boolean;
        path: string;
        level: number;
        text: string;
        id: string;
        store: TreeListItemStore;
        get name(): string;
        pathParts: string[];
        templateName: string;
        actionsTemplate: string;
        hasContent: boolean;
        get treeListController(): ITreeListController;
        itemsProvider: DevExpress.Analytics.Utils.IItemsProvider;
        toggleCollapsed: (shouldExpand?: boolean) => void;
        toggleSelected: (_?: any, event?: JQueryEventObject) => void;
        getItems: () => DevExpress.Analytics.Internal.DxPromise<TreeListItemModel[]>;
        dispose(): void;
        templates: {
            accordionItem: string;
            headerItem: string;
            headerItemContent: string;
            itemTextContent: string;
            actionsContainer: string;
        };
    }
    export class TreeListRootItemModel extends TreeListItemModel {
        private _options;
        private _resolver;
        dispose(): void;
        walkOnTree(walkCallBack: (item: TreeListItemModel) => void): {
            stop: () => void;
        };
        private _visitNextNode;
        constructor(_options: ITreeListOptions, path?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string | string[]>, onItemsVisibilityChanged?: () => any, rtl?: boolean);
        _onItemsChanged(): void;
    }
    export const aceAvailable: (newVal?: boolean) => any;
    export interface IPopupEditorViewModel extends IViewModel {
        popupVisible: boolean;
        setPopupVisible: (value: boolean) => void;
        buttonItems: unknown[];
        onHidingHandler: () => void;
        saveLocalization: string;
        cancelLocalization: string;
        save: (sender?: unknown) => void;
        close: () => void;
    }
    export abstract class PopupEditorModelBase<TViewModel extends IPopupEditorViewModel = IPopupEditorViewModel> extends BaseRenderingModel<TViewModel> {
        deferredUpdateViewModel(): boolean;
        private saveStateFollow;
        private followSaveState;
        protected getButtonItems(): unknown[];
        get buttonItems(): unknown[];
        protected saveStateSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        canSave(): boolean;
        save(sender?: unknown): void;
        close(): void;
        onHidingHandler(): void;
        get cancelLocalization(): string;
        get saveLocalization(): string;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<PopupEditorModelBase<TViewModel>>): void;
        protected republishButtonItems(): void;
        createViewModel(): TViewModel;
        popupVisible: boolean;
        disableSaveButton: boolean;
    }
    export interface ICriteriaEditorContext {
        isFilter: boolean;
        value: string;
    }
    export interface ICriteriaEditorViewModel extends IPopupEditorViewModel {
        aceAvailable: boolean;
        resizeAceEditor: () => void;
    }
    export abstract class CriteriaEditorModelBase<TViewModel extends ICriteriaEditorViewModel = ICriteriaEditorViewModel> extends PopupEditorModelBase<TViewModel> {
        private resizeListeners;
        abstract getEditorContext(): ICriteriaEditorContext;
        private editorContainerSubscription;
        addResizeListener(listener: () => unknown): void;
        setCriteriaValue(value: string): void;
        resizeAceEditor(): void;
        protected notifyResizeListeners(): void;
        dispose(): void;
        protected withEditorContainer(callback: (editor: any) => void): void;
        createViewModel(): TViewModel;
        editorContainer: any;
        aceAvailable: any;
        value: string;
    }
    export function wrapOptions(editorViewModel: DevExpress.Analytics.Widgets.IEditorViewModel, options?: ICollectionEditorOptionsBase): ICollectionEditorOptions;
    export interface ICollectionItemWrapperViewModel extends IViewModel, ICollapsedViewModel {
        value: any;
        itemViewModel: DevExpress.Analytics.Serializer.Native.IViewModel | undefined;
        selected: boolean;
        index: number;
        level: number;
        padding: number;
        name: string;
        disabled: boolean;
        getProperties: (options: any) => DevExpress.Analytics.Widgets.IObjectPropertiesViewModel;
        select: (e: any, force: any) => void;
    }
    export interface ICollectionEditorOptionsBase {
        _accessibilityProvider?: DevExpress.Analytics.Internal.PropertiesAccessibilityProvider;
        addHandler: () => any;
        removeHandler?: (parameter: any, selectedIndex?: number) => any;
        onValueChanged?: (array: any[], args: DevExpress.Analytics.Serializer.Native.ArrayPropertyChangedEventArgs<any>) => any;
        displayName?: string;
        displayPropertyName?: string;
        hideButtons?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<boolean>;
        allowEditItems?: boolean;
        allowReorderItems?: boolean;
        showScroll?: boolean;
        selectedItem?: DevExpress.Analytics.Serializer.Native.IValueAccessor<any>;
        collapsed?: boolean;
        alwaysShow?: boolean;
        level?: number;
        template?: string;
        editorTemplate?: string;
        textEmptyArray?: DevExpress.Analytics.Internal.ILocalizationInfo;
        isVisibleButton?: (index: any, buttonName: any) => boolean;
        isDisabledButton?: (index: any, buttonName: any) => boolean;
        rootContext: DevExpress.Analytics.Internal.DesignerRootModel;
    }
    export interface ICollectionEditorOptions extends ICollectionEditorOptionsBase {
        values: any[];
        undoEngine?: DevExpress.Analytics.Internal.IUndoEngine;
        info?: DevExpress.Analytics.Utils.ISerializationInfo;
        editor?: DevExpress.Analytics.Widgets.Editor;
    }
    type CollectionEditorViewModelButtonType = {
        visible: boolean;
        disabled: boolean;
        action: (model: any) => void;
        text: string;
        template: typeof DevExpress.Analytics.Internal.editor_template;
    };
    export interface ICollectionEditorViewModel extends ICollapsedViewModel, IViewModel {
        alwaysShow: boolean;
        contentId: string;
        headerId: string;
        showButtons: boolean;
        buttons: {
            up: CollectionEditorViewModelButtonType;
            down: CollectionEditorViewModelButtonType;
            add: CollectionEditorViewModelButtonType;
            delete: CollectionEditorViewModelButtonType;
        };
        displayName: string;
        level: number;
        padding: number;
        disabled: boolean;
        showScroll: boolean;
        emptyAreaText: string;
        values: ICollectionItemWrapperViewModel[];
        keyboardHelper: DevExpress.Analytics.Internal.AccordionKeyboardHelper;
        hasExpanded: boolean;
    }
    export class CollectionEditorModel extends BaseRenderingModel<ICollectionEditorViewModel> {
        deferredUpdateViewModel(): boolean;
        createViewModel(): ICollectionEditorViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs | DevExpress.Analytics.Serializer.Native.ArrayPropertyChangedEventArgs): void;
        dispose(): void;
        private _textEmptyArray;
        private _timeoutItemRendered;
        private _move;
        private _setSelectedIndex;
        options: ICollectionEditorOptions;
        displayPropertyName: string;
        showScroll: boolean;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs | DevExpress.Analytics.Serializer.Native.ArrayPropertyChangedEventArgs): void;
        constructor(options: ICollectionEditorOptions, disabled?: boolean);
        setAllowEditItems(allowEditItems: boolean): void;
        getDisplayTextButton(key: string): string;
        getDisplayTextEmptyArray(): string;
        buttonMap: {
            [keyname: string]: DevExpress.Analytics.Internal.ILocalizationInfo & {
                iconClass: string;
            };
        };
        headerId: string;
        contentId: string;
        isVisibleButton: (buttonName: any) => boolean;
        isDisabledButton: (buttonName: any) => boolean;
        listKeyboardHelper: DevExpress.Analytics.Internal.ListKeyboardHelper;
        level: number;
        padding: number;
        addHandler: () => any;
        _accessibilityProvider: DevExpress.Analytics.Internal.PropertiesAccessibilityProvider;
        keyboardHelper: DevExpress.Analytics.Internal.AccordionKeyboardHelper;
        removeHandler: (selectedItem: any, index?: number) => void;
        add(model: any): void;
        up(model: any): void;
        down(model: any): void;
        delete(model: any): void;
        select(model: {
            index: ICollectionItemWrapperViewModel["index"];
            value: ICollectionItemWrapperViewModel["value"];
        }, force?: boolean): void;
        selectedIndex: number;
        collapsed: boolean;
        alwaysShow: boolean;
        displayName: string;
        values: any[];
        showButtons: boolean;
        hasExpanded: boolean;
        hideButtons: DevExpress.Analytics.Serializer.Native.MaybeAccessor<boolean>;
        allowEditItems: boolean;
        allowReorderItems: boolean;
        disabled: boolean;
        rootContext: DevExpress.Analytics.Internal.DesignerRootModel;
    }
    export {};
    export const availableFonts: DevExpress.Analytics.Internal.IGlobalSubscribableValue<{
        [key: string]: string;
    }>;
    export class DataMemberTreeListController extends BaseEmptyModel implements ITreeListController {
        dispose(): void;
        itemsFilter(item: DevExpress.Analytics.Utils.IDataMemberInfo): boolean;
        hasItems(item: DevExpress.Analytics.Utils.IDataMemberInfo): boolean;
        canSelect(value: TreeListItemModel): boolean;
        select(value: TreeListItemModel): void;
        isDraggable(item: TreeListItemModel): boolean;
        selectedItem: TreeListItemModel;
        suppressActions: boolean;
        searchEnabled: boolean;
        textToSearch: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>;
    }
    export function getDisplayName(displayNameProvider: DevExpress.Analytics.Utils.IDisplayNameProvider, path: string, dataMember: string, dataSource?: object): DevExpress.Analytics.Internal.DxPromise<string>;
    export interface ITreeListSearchViewModel extends IViewModel {
        value: string;
        onValueChanged: (e: {
            value: string;
        }) => void;
        searchPlaceholder: () => string;
    }
    export class TreeListSearchModel extends BaseRenderingModel<ITreeListSearchViewModel> {
        deferredUpdateViewModel(): boolean;
        static createController(element: Element, controllers: ITreeListController[], modelType?: typeof TreeListSearchModel, templateName?: string): TreeListSearchModel;
        private _processedNodes;
        private _currentProcess;
        private _timeout;
        dispose(): void;
        clearProcess(): void;
        valueChanged(newValue: string): void;
        private expandNodePath;
        addController(root: TreeListRootItemModel): void;
        constructor();
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<TreeListSearchModel>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<TreeListSearchModel>): void;
        createViewModel(): ITreeListSearchViewModel;
        searchTimeout: number;
        value: string;
        _roots: TreeListRootItemModel[];
        searchPlaceholder: () => string;
    }
    export class dxFieldListPicker extends dxDropDownBox {
        _path: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>;
        _value: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>;
        _parentViewport: HTMLElement;
        _hasDisplayNameOption: boolean;
        _defaultPosition: any;
        _pickedByUser: boolean;
        _searchModel: TreeListSearchModel;
        updateOptions(options: any): void;
        constructor($element: any, options: any);
        _showDropDown(): void;
        _getMaxHeight(): number;
        _hideOnBlur(): boolean;
        _closeOutsideDropDownHandler(e: {
            target: Node;
        }): any;
        _popupConfig(): any;
        _setTitle(text: string): void;
        _renderDisplayText(newValue: any): void;
        _optionChanged(args: {
            name: string;
            value: any;
            previousValue: any;
        }): void;
        private _updateItemProvider;
        _clearValueHandler(): void;
        _renderPopupContent(): void;
    }
    export class RequiredNullableEditor extends EditorValidatorMutable {
        _getEditorValidationRules(): DevExpress.common.ValidationRule[];
    }
    export function createNumericEditor(dotNetTypeFullName: DevExpress.Analytics.Internal.DotnetTypes, specifics: string): {
        header: string;
        editorType: any;
    };
    export function createDateEditor(dotNetTypeFullName: DevExpress.Analytics.Internal.DotnetTypes): {
        header: string;
        editorType: any;
    };
    export type DateTimeOffsetDateBoxProperties = DevExpress.ui.dxDateBox.Properties & {
        closeOnValueChange?: boolean;
    };
    export interface IDateTimeOffsetPartsViewModel extends IViewModel {
        dateValue: Date;
        offsetValue: string;
        getDateBoxOptions: (extra: DateTimeOffsetDateBoxProperties) => DateTimeOffsetDateBoxProperties;
        getOffsetBoxOptions: (extra: DevExpress.ui.dxSelectBox.Properties) => DevExpress.ui.dxSelectBox.Properties;
    }
    export class DateTimeOffsetParts extends BaseRenderingModel<IDateTimeOffsetPartsViewModel> {
        private valueAccessor;
        private form;
        constructor(valueAccessor: DevExpress.Analytics.Serializer.Native.IValueAccessor<string | Date>, form: DevExpress.Analytics.Internal.DateTimeOffsetForm);
        createViewModel(): IDateTimeOffsetPartsViewModel;
        private getDateBoxOptions;
        private getOffsetItems;
        private getOffsetBoxOptions;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<DateTimeOffsetParts>): void;
        setDate(date: Date): void;
        setOffset(offset: string): void;
        private holdsValue;
        dateValue: Date;
        offsetValue: string;
    }
    export interface IExpressionEditorItem {
        text: string;
        description?: string;
        descriptionStringId?: string;
    }
    export interface IExpressionEditorOperatorItem extends IExpressionEditorItem {
        image?: string;
        hasSeparator?: boolean;
    }
    export const operatorNames: Array<IExpressionEditorOperatorItem>;
    export interface IExpressionEditorFunctionItem extends IExpressionEditorItem {
        paramCount: number;
        displayName?: string;
    }
    export interface IExpressionEditorFunction {
        display: string;
        localizationId?: string;
        items?: {
            [key: string]: Array<IExpressionEditorFunctionItem>;
        };
        category?: string;
    }
    export const insertOrUpdateFunctions: (functions: any | Array<IExpressionEditorFunction>, addins: any | Array<IExpressionEditorFunction>) => any;
    export const functionDisplay: DevExpress.Analytics.Internal.IGlobalSubscribableValue<IExpressionEditorFunction[]>;
    export const resetFunctionDisplay: () => IExpressionEditorFunction[];
    export function combineFunctionDisplay(addins: any | Array<IExpressionEditorFunction>): Array<IExpressionEditorFunction>;
    export interface IExpressionEditorToolTabViewModel extends IViewModel<ExpressionEditorToolTab> {
        templateName: string;
        content: unknown;
        click: (item: unknown) => void;
        dblclick: (item: unknown, element?: HTMLElement) => void;
        visible: boolean;
    }
    export interface IExpressionEditorToolTabOptions {
        templateName: string;
        content: DevExpress.Analytics.Serializer.Native.IValueAccessor<unknown>;
        visible?: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        click?: (item: unknown) => void;
        dblclick?: (item: unknown, element?: HTMLElement) => void;
    }
    export class ExpressionEditorToolTab extends BaseRenderingModel<IExpressionEditorToolTabViewModel> {
        private options;
        deferredUpdateViewModel(): boolean;
        constructor(options: IExpressionEditorToolTabOptions);
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ExpressionEditorToolTab>): void;
        createViewModel(): IExpressionEditorToolTabViewModel;
        templateName: string;
        content: unknown;
        visible: boolean;
    }
    export interface IExpressionEditorContentViewModel extends IViewModel<ExpressionEditorContent> {
        name: string;
        showDescription: boolean;
        isSelected: boolean;
        data: unknown;
    }
    export abstract class ExpressionEditorContent extends BaseRenderingModel<IExpressionEditorContentViewModel> {
        name: string;
        showDescription: boolean;
        deferredUpdateViewModel(): boolean;
        constructor(name: string, showDescription: boolean);
        protected abstract getData(): unknown;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ExpressionEditorContent>): void;
        createViewModel(): IExpressionEditorContentViewModel;
        isSelected: boolean;
    }
    export interface IExpressionEditorFieldsData {
        fields: ITreeListOptions;
        parameters: ITreeListOptions;
    }
    export class ExpressionEditorFieldsContent extends ExpressionEditorContent {
        constructor(fields: DevExpress.Analytics.Serializer.Native.MaybeAccessor<ITreeListOptions>, parameters: DevExpress.Analytics.Serializer.Native.MaybeAccessor<ITreeListOptions>, templateName?: string);
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ExpressionEditorFieldsContent>): void;
        protected getData(): unknown;
        data: IExpressionEditorFieldsData;
    }
    export interface IExpressionEditorCollectionDataViewModel extends IViewModel<ExpressionEditorCollectionContent> {
        items: unknown[];
        selectedItem: unknown;
        selectItem: (item: unknown) => void;
    }
    export class ExpressionEditorCollectionContent extends ExpressionEditorContent {
        items: IExpressionEditorItem[];
        constructor(items: IExpressionEditorItem[], showDescription: boolean, name?: string);
        protected getData(): unknown;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ExpressionEditorCollectionContent>): void;
        selectedItem: unknown;
    }
    export interface IExpressionEditorFunctionsDataViewModel extends IViewModel<ExpressionEditorFunctionsContent> {
        items: IExpressionEditorFunctionItem[];
        availableItems: IExpressionEditorFunctionItem[];
        selectedItem: unknown;
        selectItem: (item: unknown) => void;
        textToSearch: string;
        onTextToSearchChanged: (e: {
            value: string;
        }) => void;
    }
    export class ExpressionEditorFunctionsContent extends ExpressionEditorContent {
        private searchTimeout;
        constructor();
        private filterItems;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ExpressionEditorFunctionsContent>): void;
        dispose(): void;
        protected getData(): unknown;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ExpressionEditorFunctionsContent>): void;
        textToSearch: string;
        selectedItem: unknown;
        items: IExpressionEditorFunctionItem[];
        availableItems: IExpressionEditorFunctionItem[];
    }
    interface IExpressionEditorFunctionGroup {
        display: string;
        data: IExpressionEditorFunctionItem[];
    }
    interface IExpressionEditorFunctionsCategoryItem {
        display: string;
        data: IExpressionEditorFunctionItem[];
        isSelected: boolean;
        select: () => void;
    }
    export interface IExpressionEditorFunctionsCategoryViewModel extends IViewModel<ExpressionEditorFunctionsCategory> {
        displayName: string;
        templateName: string;
        content: IExpressionEditorContentViewModel;
        collapsed: boolean;
        collapsedAccessor: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        isSelected: boolean;
        items: IExpressionEditorFunctionsCategoryItem[];
        allItems: IExpressionEditorFunctionItem[];
        selectHeader: () => void;
    }
    export class ExpressionEditorFunctionsCategory extends BaseRenderingModel<IExpressionEditorFunctionsCategoryViewModel> {
        displayName: string;
        private groups;
        private onSelected;
        deferredUpdateViewModel(): boolean;
        constructor(displayName: string, groups: IExpressionEditorFunctionGroup[], onSelected: (content: IExpressionEditorContentViewModel) => void);
        private holdsSelection;
        private selectionSources;
        selectHeader(): void;
        private selectGroup;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ExpressionEditorFunctionsCategory>): void;
        createViewModel(): IExpressionEditorFunctionsCategoryViewModel;
        content: ExpressionEditorFunctionsContent;
        allItems: IExpressionEditorFunctionItem[];
        collapsed: boolean;
        selectedGroup: IExpressionEditorFunctionGroup;
        isSelected: boolean;
    }
    export interface IExpressionEditorCategory {
        displayName: string;
        content?: IExpressionEditorContentViewModel;
        templateName?: string;
        dispose?: () => void;
    }
    export interface IExpressionEditorToolsViewModel extends IViewModel<Tools> {
        toolBox: IExpressionEditorToolTabViewModel[];
        searchPlaceholder: () => string;
    }
    export class Tools extends BaseRenderingModel<IExpressionEditorToolsViewModel> {
        private parametersOptions;
        private expressionOptions;
        private fieldListOptions?;
        deferredUpdateViewModel(): boolean;
        private defaultClick;
        private tabs;
        private ownedCategories;
        searchPlaceholder: () => string;
        private localizedExpressionEditorItem;
        private initDescription;
        private own;
        private createFieldsCategory;
        private createConstantCategory;
        private createOperatorsCategory;
        private createFunctionsCategoryGroup;
        private compareFunctionItems;
        private createFunctionsCategory;
        private functionGroups;
        private disposeCategories;
        constructor(onClick: (item: unknown, element?: HTMLElement) => void, parametersOptions: DevExpress.Analytics.Serializer.Native.MaybeAccessor<ITreeListOptions>, expressionOptions: DevExpress.Analytics.Serializer.Native.IValueAccessor<IExpressionOptions>, fieldListOptions?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<ITreeListOptions>);
        private updateCategories;
        resetCategoriesSelection(): void;
        private resolveContent;
        private onCategoryClick;
        private selectContent;
        createViewModel(): IExpressionEditorToolsViewModel;
        dispose(): void;
        toolBox: IExpressionEditorToolTabViewModel[];
        categories: IExpressionEditorCategory[];
        description: string;
        selectedContent: ExpressionEditorContent;
        showDescription: boolean;
    }
    export const RangeSpecific = "range";
    export function createExpressionEditorCollectionToolOptions(collectionItems: IExpressionEditorItem[], toolName: string, displayToolName: string, showDescription: boolean): IExpressionEditorCategory;
    export {};
    export interface ICompletionRootItem {
        name: string;
        needPrefix?: boolean;
        rootPath?: string;
    }
    export interface ICodeCompletorOptions {
        editor: any;
        bindingContext: any;
        fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>;
        path: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>;
        functions?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<Array<IExpressionEditorFunction>>;
        rootItems?: Array<ICompletionRootItem>;
        getRealExpression?: (path: string, member: string) => DevExpress.Analytics.Internal.DxPromise<string>;
    }
    export class CodeCompletor extends Disposable {
        private _options;
        private _fieldListProvider;
        private _path;
        private _editor;
        private _contextPath;
        private _functions;
        private _rootItems;
        private _isInContext;
        private _getPath;
        private _previousSymbol;
        beforeInsertMatch(editor: any, token: any, parentPrefix: any): void;
        insertMatch(editor: any, parentPrefix: any, fieldName: any): void;
        generateFieldDisplayName(parentPrefix: any, displayName: any): string;
        private _convertDataMemberInfoToCompletions;
        private _combinePath;
        private _getParentPrefix;
        private _getRealPath;
        private _getFields;
        private static _cleanupFields;
        private _processFields;
        private _readFunctions;
        getFunctionsCompletions(): any[];
        getAggregateCompletions(): any[];
        getOperatorCompletions(prefix: any): {
            caption: string;
            snippet: string;
            meta: string;
        }[];
        private _addFunctions;
        private _addAggregates;
        private _addOperators;
        private _addParameterOperators;
        private _getOperands;
        private _getOperandsOrOperators;
        private _findStartContextTokenPosition;
        private _findOpenedStartContext;
        private _findOpenedAggregates;
        private _getContextPath;
        private _getCompletions;
        defaultProcess(getToken: () => any, text: any, completions: any): DevExpress.Analytics.Internal.DxPromise<any>;
        constructor(_options: ICodeCompletorOptions);
        identifierRegexps: RegExp[];
        getCompletions(aceEditor: any, session: any, pos: any, prefix: any, callback: any): void;
        getDocTooltip(item: any): void;
    }
    export function createFunctionCompletion(fnInfo: IExpressionEditorFunctionItem, name: string, insertValue?: string): {
        caption: string;
        snippet: string;
        meta: string;
        tooltip: string;
        score: number;
        completer: {
            insertMatch: (editor: any, data: any) => void;
        };
    };
    export function trimBrackets(value: string): string;
    export class FilterEditorSerializer {
        operatorTokens: {
            Plus: string;
            Minus: string;
            Equal: string;
            NotEqual: string;
            Greater: string;
            Less: string;
            LessOrEqual: string;
            GreaterOrEqual: string;
            Divide: string;
            BitwiseAnd: string;
            BitwiseOr: string;
            BitwiseXor: string;
            Modulo: string;
            Multiply: string;
        };
        custom?: (criteriaOperator: DevExpress.Analytics.Criteria.CriteriaOperator, reverse: boolean) => string;
        serializeGroupOperand(groupOperator: DevExpress.Analytics.Criteria.GroupOperator, reverse: boolean): any;
        serializeAggregateOperand(aggregateOperand: DevExpress.Analytics.Criteria.AggregateOperand, reverse: boolean): any;
        serializeOperandProperty(operandProperty: DevExpress.Analytics.Criteria.OperandProperty): string;
        serializeOperandValue(operandValue: DevExpress.Analytics.Criteria.OperandValue): any;
        serializeOperandParameter(operandParameter: DevExpress.Analytics.Criteria.OperandParameter): string;
        serializeBetweenOperator(betweenOperator: DevExpress.Analytics.Criteria.BetweenOperator, reverse: boolean): any;
        serializeInOperator(inOperator: DevExpress.Analytics.Criteria.InOperator, reverse: boolean): any;
        serializeBinaryOperator(binaryOperator: DevExpress.Analytics.Criteria.BinaryOperator, reverse: boolean): any;
        serializeUnaryOperator(unaryOperator: DevExpress.Analytics.Criteria.UnaryOperator, reverse: boolean): any;
        serializeFunctionOperator(functionOperator: DevExpress.Analytics.Criteria.FunctionOperator, reverse: boolean): any;
        constructor(operatorTokens?: {
            Plus: string;
            Minus: string;
            Equal: string;
            NotEqual: string;
            Greater: string;
            Less: string;
            LessOrEqual: string;
            GreaterOrEqual: string;
            Divide: string;
            BitwiseAnd: string;
            BitwiseOr: string;
            BitwiseXor: string;
            Modulo: string;
            Multiply: string;
        }, custom?: (criteriaOperator: DevExpress.Analytics.Criteria.CriteriaOperator, reverse: boolean) => string);
        serialize(criteriaOperator: DevExpress.Analytics.Criteria.CriteriaOperator, reverse?: boolean): any;
        deserialize(stringCriteria: string): DevExpress.Analytics.Criteria.CriteriaOperator;
        deserializeOperand(operand: DevExpress.Analytics.Criteria.CriteriaOperator): DevExpress.Analytics.Criteria.CriteriaOperator;
    }
    export type ResizeHandlerOptions = {
        resultSize?: DevExpress.Analytics.Serializer.Native.IValueAccessor<number>;
        disabled?: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        onResize?: () => void;
    };
    export class ResizeHelper {
        options: ResizeHandlerOptions;
        private _resize;
        constructor(options?: ResizeHandlerOptions);
        resizable(resizeHandler: object, handles: string): DevExpress.Analytics.Internal.IResizableOptions;
        stopResize: () => void;
        resize: (params: {
            size: DevExpress.Analytics.Elements.ISize;
            delta: {
                dx: number;
                dy: number;
                dw: number;
                dh: number;
            };
            element: HTMLDivElement;
        }) => void;
    }
    export class ExpressionEditorTreeListController extends TreeListController {
        fieldName: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>;
        putSelectionHandler: (item: TreeListItemModel, element: any) => void;
        selectionHandler?: (item: TreeListItemModel) => void;
        customFilter?: (path: string) => boolean;
        constructor(fieldName: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>, putSelectionHandler: (item: TreeListItemModel, element: any) => void, selectionHandler?: (item: TreeListItemModel) => void, customFilter?: (path: string) => boolean);
        itemsFilter(item: DevExpress.Analytics.Utils.IDataMemberInfo, path: string): boolean;
        select(value: TreeListItemModel): void;
        getActions(item: TreeListItemModel): DevExpress.Analytics.Utils.IAction[];
        canSelect(value: TreeListItemModel): boolean;
    }
    export class ExpressionEditorParametersTreeListController extends TreeListController {
        customFilter: (item: DevExpress.Analytics.Utils.IDataMemberInfo) => boolean;
        putSelectionHandler: (selectedItemPath: string, element: HTMLElement) => void;
        selectionHandler?: (item: TreeListItemModel) => void;
        constructor(customFilter: (item: DevExpress.Analytics.Utils.IDataMemberInfo) => boolean, putSelectionHandler: (selectedItemPath: string, element: HTMLElement) => void, selectionHandler?: (item: TreeListItemModel) => void);
        itemsFilter(item: DevExpress.Analytics.Utils.IDataMemberInfo): boolean;
        select(value: TreeListItemModel): void;
        getActions(item: TreeListItemModel): DevExpress.Analytics.Utils.IAction[];
        canSelect(value: TreeListItemModel): boolean;
    }
    export abstract class ExpressionOptionsBase<TExpression = unknown> extends BaseEmptyModel implements IExpressionOptions {
        serializationInfo?: DevExpress.Analytics.Utils.ISerializationInfo;
        value: string;
        path: string;
        functions: Array<IExpressionEditorFunction>;
        fieldName: string;
        expression: TExpression;
        isValid: boolean;
        warningMessage: string;
        private valueWritable;
        protected setValueSource(source: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>): void;
        setPathSource(source: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>): void;
        protected setFunctionsSource(source: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IExpressionEditorFunction[]>): void;
        setFieldNameSource(source: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>): void;
        private followSourceInto;
        protected tryWriteValue(newValue: string): void;
    }
    export class ExpressionOptions extends ExpressionOptionsBase implements IExpressionOptions {
        constructor(value?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>, path?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>, functions?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IExpressionEditorFunction[]>);
        validate?: (criteria: DevExpress.Analytics.Criteria.CriteriaOperator) => boolean;
        customizeCategories?: (sender: any, categories: any, dblclick?: unknown) => void;
        customizeContext?: (context: ICriteriaEditorContext) => void;
        onHiding?: (e: any) => void;
        onShowing?: (e: any) => void;
        onContentReady?: (e: any) => void;
        theme?: string;
        patchFieldName?: (fieldName: string) => string;
        rootItems?: Array<ICompletionRootItem>;
        itemsProvider?: DevExpress.Analytics.Utils.IItemsProvider;
    }
    export interface IKoCollectionEditorOptions extends ICollectionEditorOptionsBase {
        values: DevExpress.Analytics.Serializer.Native.MaybeAccessor<unknown[]>;
        undoEngine?: DevExpress.Analytics.Internal.IUndoEngine;
        info?: DevExpress.Analytics.Utils.ISerializationInfo;
    }
    export function createCollectionEditorModel(options: IKoCollectionEditorOptions, source: DevExpress.Analytics.Serializer.Native.IValueAccessor<unknown[]>, viewModel: DevExpress.Analytics.Widgets.IEditorViewModel, rootContext: DevExpress.Analytics.Internal.DesignerRootModel): CollectionEditorModel;
    export function initDisplayText(object: {
        name: string;
        localizationId?: string;
        displayText?: string;
    }): void;
    export interface IFilterEditorPopupDataViewModel extends IViewModel<FilterEditorPopupData> {
        data: unknown;
        template: string;
        click: (item: unknown) => void;
        isFiltered: boolean;
        value: string;
        onValueChanged: (e: {
            value: string;
        }) => void;
        searchPlaceholder: () => string;
    }
    export class FilterEditorPopupData extends BaseRenderingModel<IFilterEditorPopupDataViewModel> {
        private _readItems;
        template: string;
        click: (item: unknown) => void;
        isFiltered: boolean;
        deferredUpdateViewModel(): boolean;
        constructor(_readItems: () => unknown, template: string, click: (item: unknown) => void, isFiltered: boolean);
        get data(): unknown;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FilterEditorPopupData>): void;
        createViewModel(): IFilterEditorPopupDataViewModel;
        value: string;
    }
    export class FilterEditorAddOn extends Disposable {
        private _popupService;
        private _action;
        private _popupData;
        private get _surface();
        private _updateActions;
        constructor(criteria: DevExpress.Analytics.Widgets.Filtering.ICriteriaOperatorSurfaceViewModel, popupService: DevExpress.Analytics.Internal.PopupService, action: string, propertyName: any, templateName?: any);
        showPopup: (_: any, element: any) => void;
        popupContentTemplate: string;
        propertyName: string;
        target: DevExpress.Analytics.Widgets.Filtering.ICriteriaOperatorSurfaceViewModel;
    }
    export class FilterEditorTreeListController extends BaseEmptyModel implements ITreeListController {
        itemsFilter(item: DevExpress.Analytics.Utils.IDataMemberInfo): boolean;
        hasItems(item: DevExpress.Analytics.Utils.IDataMemberInfo): boolean;
        canSelect(value: TreeListItemModel): boolean;
        select(value: TreeListItemModel): void;
        dispose(): void;
        isDraggable(item: TreeListItemModel): boolean;
        selectedItem: DevExpress.Analytics.Utils.IDataMemberInfo;
    }
    export enum CriteriaSurfaceValidatorState {
        Left = 0,
        Right = 1,
        Unary = 2
    }
    export class CriteriaSurfaceValidator {
        customValidate(operator: any, from: CriteriaSurfaceValidatorState): boolean;
        checkLeftPart(leftPart: any): boolean;
        _checkRightPart(criteriaOperator: any): any;
        checkRightPart(rigthPart: any): any;
        aggregateIsValid(criteriaOperator: DevExpress.Analytics.Criteria.AggregateOperand): any;
        commonOperandValid(criteriaOperator: DevExpress.Analytics.Criteria.CriteriaOperator): any;
        groupIsValid(criteriaOperator: DevExpress.Analytics.Criteria.GroupOperator): boolean;
        unaryIsValid(criteriaOperator: DevExpress.Analytics.Criteria.UnaryOperator): any;
        validateModel(criteriaOperator: DevExpress.Analytics.Criteria.CriteriaOperator): any;
    }
    export type AvailableOperatorsKeys = "AfterMidday" | "And" | "AndReversed" | "Avg" | "BeforeMidday" | "Between" | "BetweenReversed" | "Contains" | "ContainsReversed" | "Count" | "EndsWith" | "Equal" | "EqualReversed" | "Exists" | "Greater" | "GreaterOrEqual" | "GreaterOrEqualReversed" | "GreaterReversed" | "In" | "InReversed" | "IsAfternoon" | "IsApril" | "IsAugust" | "IsDecember" | "IsEvening" | "IsFebruary" | "IsFreeTime" | "IsJanuary" | "IsJuly" | "IsJune" | "IsLastHour" | "IsLastMonth" | "IsLastYear" | "IsLunchTime" | "IsMarch" | "IsMay" | "IsMorning" | "IsNextHour" | "IsNextMonth" | "IsNextYear" | "IsNight" | "IsNullReversed" | "IsNovember" | "IsNull" | "IsNullOrEmpty" | "IsNullOrEmptyReversed" | "IsOctober" | "IsOutlookIntervalBeyondThisYear" | "IsOutlookIntervalLastWeek" | "IsOutlookIntervalNextWeek" | "IsOutlookIntervalPriorThisYear" | "IsOutlookIntervalToday" | "IsOutlookIntervalTomorrow" | "IsOutlookIntervalYesterday" | "IsSameDay" | "IsSameHour" | "IsSameTime" | "IsSeptember" | "IsThisHour" | "IsThisMonth" | "IsThisWeek" | "IsThisYear" | "IsWorkTime" | "IsYearToDate" | "Less" | "LessOrEqual" | "LessOrEqualReversed" | "LessReversed" | "Like" | "LikeReversed" | "Max" | "Min" | "NotEqual" | "NotEqualReversed" | "Or" | "OrReversed" | "StartsWith" | "Sum";
    export const AvailableOperators: {
        AfterMidday: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        And: {
            name: string;
            _type: "group";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.GroupOperatorType;
            type: typeof DevExpress.Analytics.Criteria.GroupOperatorType;
            localizationId: string;
        };
        AndReversed: {
            name: string;
            _type: "group";
            value: DevExpress.Analytics.Criteria.GroupOperatorType;
            reverse: true;
            type: typeof DevExpress.Analytics.Criteria.GroupOperatorType;
            localizationId: string;
        };
        Avg: {
            name: string;
            _type: "aggregate";
            value: string;
            insertVal: string;
            type: typeof DevExpress.Analytics.Criteria.AggregateOperand;
            localizationId: string;
        };
        BeforeMidday: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        Between: {
            name: string;
            _type: "between";
            value: string;
            insertVal: string;
            paramCount: number;
            type: typeof DevExpress.Analytics.Criteria.BetweenOperator;
            localizationId: string;
        };
        BetweenReversed: {
            name: string;
            _type: "between";
            value: string;
            insertVal: string;
            paramCount: number;
            type: typeof DevExpress.Analytics.Criteria.BetweenOperator;
            reverse: true;
            localizationId: string;
        };
        Contains: {
            name: string;
            _type: "function";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        ContainsReversed: {
            name: string;
            _type: "function";
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            reverse: true;
            localizationId: string;
        };
        Count: {
            name: string;
            _type: "aggregate";
            value: string;
            insertVal: string;
            type: typeof DevExpress.Analytics.Criteria.AggregateOperand;
            localizationId: string;
        };
        EndsWith: {
            name: string;
            _type: "function";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        Equal: {
            name: string;
            _type: "binary";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.BinaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
            localizationId: string;
        };
        EqualReversed: {
            name: string;
            _type: "binary";
            hidden: true;
            reverse: true;
            value: DevExpress.Analytics.Criteria.BinaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
            localizationId: string;
        };
        Exists: {
            name: string;
            _type: "aggregate";
            value: string;
            insertVal: string;
            type: typeof DevExpress.Analytics.Criteria.AggregateOperand;
            localizationId: string;
        };
        Greater: {
            name: string;
            _type: "binary";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.BinaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
            localizationId: string;
        };
        GreaterOrEqual: {
            name: string;
            _type: "binary";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.BinaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
            localizationId: string;
        };
        GreaterOrEqualReversed: {
            name: string;
            _type: "binary";
            hidden: true;
            reverse: true;
            value: DevExpress.Analytics.Criteria.BinaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
            localizationId: string;
        };
        GreaterReversed: {
            name: string;
            _type: "binary";
            hidden: true;
            reverse: true;
            value: DevExpress.Analytics.Criteria.BinaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
            localizationId: string;
        };
        In: {
            name: string;
            _type: "in";
            value: string;
            insertVal: string;
            paramCount: number;
            type: typeof DevExpress.Analytics.Criteria.InOperator;
            localizationId: string;
        };
        InReversed: {
            name: string;
            _type: "in";
            value: string;
            type: typeof DevExpress.Analytics.Criteria.InOperator;
            reverse: true;
            localizationId: string;
        };
        IsAfternoon: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsApril: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsAugust: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsDecember: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsEvening: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsFebruary: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsFreeTime: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsJanuary: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsJuly: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsJune: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsLastHour: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsLastMonth: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsLastYear: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsLunchTime: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsMarch: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsMay: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsMorning: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsNextHour: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsNextMonth: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsNextYear: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsNight: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsNullReversed: {
            name: string;
            _type: "unary";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.UnaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.UnaryOperatorType;
            reverse: true;
            localizationId: string;
        };
        IsNovember: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsNull: {
            name: string;
            _type: "unary";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.UnaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.UnaryOperatorType;
            localizationId: string;
        };
        IsNullOrEmpty: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsNullOrEmptyReversed: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            reverse: true;
            localizationId: string;
        };
        IsOctober: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsOutlookIntervalBeyondThisYear: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsOutlookIntervalLastWeek: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsOutlookIntervalNextWeek: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsOutlookIntervalPriorThisYear: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsOutlookIntervalToday: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsOutlookIntervalTomorrow: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsOutlookIntervalYesterday: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsSameDay: {
            name: string;
            _type: "function";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsSameHour: {
            name: string;
            _type: "function";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsSameTime: {
            name: string;
            _type: "function";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsSeptember: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsThisHour: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsThisMonth: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsThisWeek: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsThisYear: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsWorkTime: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        IsYearToDate: {
            name: string;
            _type: "function";
            insertVal: string;
            emptyRightPart: true;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        Less: {
            name: string;
            _type: "binary";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.BinaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
            localizationId: string;
        };
        LessOrEqual: {
            name: string;
            _type: "binary";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.BinaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
            localizationId: string;
        };
        LessOrEqualReversed: {
            name: string;
            _type: "binary";
            reverse: true;
            hidden: true;
            value: DevExpress.Analytics.Criteria.BinaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
            localizationId: string;
        };
        LessReversed: {
            name: string;
            _type: "binary";
            reverse: true;
            hidden: true;
            value: DevExpress.Analytics.Criteria.BinaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
            localizationId: string;
        };
        Like: {
            name: string;
            _type: "binary";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.BinaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
            localizationId: string;
        };
        LikeReversed: {
            name: string;
            _type: "binary";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.BinaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
            reverse: true;
            localizationId: string;
        };
        Max: {
            name: string;
            _type: "aggregate";
            value: string;
            insertVal: string;
            type: typeof DevExpress.Analytics.Criteria.AggregateOperand;
            localizationId: string;
        };
        Min: {
            name: string;
            _type: "aggregate";
            value: string;
            insertVal: string;
            type: typeof DevExpress.Analytics.Criteria.AggregateOperand;
            localizationId: string;
        };
        NotEqual: {
            name: string;
            _type: "binary";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.BinaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
            localizationId: string;
        };
        NotEqualReversed: {
            name: string;
            _type: "binary";
            reverse: true;
            hidden: true;
            value: DevExpress.Analytics.Criteria.BinaryOperatorType;
            type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
            localizationId: string;
        };
        Or: {
            name: string;
            _type: "group";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.GroupOperatorType;
            type: typeof DevExpress.Analytics.Criteria.GroupOperatorType;
            localizationId: string;
        };
        OrReversed: {
            name: string;
            _type: "group";
            value: DevExpress.Analytics.Criteria.GroupOperatorType;
            reverse: true;
            type: typeof DevExpress.Analytics.Criteria.GroupOperatorType;
            localizationId: string;
        };
        StartsWith: {
            name: string;
            _type: "function";
            insertVal: string;
            value: DevExpress.Analytics.Criteria.FunctionOperatorType;
            type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
            localizationId: string;
        };
        Sum: {
            name: string;
            _type: "aggregate";
            value: string;
            insertVal: string;
            type: typeof DevExpress.Analytics.Criteria.AggregateOperand;
            localizationId: string;
        };
    };
    export const equalsOperatorsGroup: ({
        name: string;
        _type: "binary";
        insertVal: string;
        value: DevExpress.Analytics.Criteria.BinaryOperatorType;
        type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
        localizationId: string;
    } | {
        name: string;
        _type: "binary";
        hidden: true;
        reverse: true;
        value: DevExpress.Analytics.Criteria.BinaryOperatorType;
        type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
        localizationId: string;
    })[];
    export const nullOperatorsGroup: {
        name: string;
        _type: "unary";
        insertVal: string;
        value: DevExpress.Analytics.Criteria.UnaryOperatorType;
        type: typeof DevExpress.Analytics.Criteria.UnaryOperatorType;
        localizationId: string;
    }[];
    export const inOperatorsGroup: ({
        name: string;
        _type: "in";
        value: string;
        insertVal: string;
        paramCount: number;
        type: typeof DevExpress.Analytics.Criteria.InOperator;
        localizationId: string;
    } | {
        name: string;
        _type: "in";
        value: string;
        type: typeof DevExpress.Analytics.Criteria.InOperator;
        reverse: true;
        localizationId: string;
    })[];
    export const greaterOperatorsGroup: ({
        name: string;
        _type: "binary";
        insertVal: string;
        value: DevExpress.Analytics.Criteria.BinaryOperatorType;
        type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
        localizationId: string;
    } | {
        name: string;
        _type: "binary";
        hidden: true;
        reverse: true;
        value: DevExpress.Analytics.Criteria.BinaryOperatorType;
        type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
        localizationId: string;
    })[];
    export const lessOperatorsGroup: ({
        name: string;
        _type: "binary";
        insertVal: string;
        value: DevExpress.Analytics.Criteria.BinaryOperatorType;
        type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
        localizationId: string;
    } | {
        name: string;
        _type: "binary";
        reverse: true;
        hidden: true;
        value: DevExpress.Analytics.Criteria.BinaryOperatorType;
        type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
        localizationId: string;
    })[];
    export const betweenOperatorsGroup: {
        name: string;
        _type: "between";
        value: string;
        insertVal: string;
        paramCount: number;
        type: typeof DevExpress.Analytics.Criteria.BetweenOperator;
        localizationId: string;
    }[];
    export const containsOperatorsGroup: ({
        name: string;
        _type: "function";
        insertVal: string;
        value: DevExpress.Analytics.Criteria.FunctionOperatorType;
        type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
        localizationId: string;
    } | {
        name: string;
        _type: "function";
        value: DevExpress.Analytics.Criteria.FunctionOperatorType;
        type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
        reverse: true;
        localizationId: string;
    })[];
    export const likeOperatorsGroup: {
        name: string;
        _type: "binary";
        insertVal: string;
        value: DevExpress.Analytics.Criteria.BinaryOperatorType;
        type: typeof DevExpress.Analytics.Criteria.BinaryOperatorType;
        localizationId: string;
    }[];
    export const isNullOrEmptyOperatorsGroup: {
        name: string;
        _type: "function";
        insertVal: string;
        emptyRightPart: true;
        value: DevExpress.Analytics.Criteria.FunctionOperatorType;
        type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
        localizationId: string;
    }[];
    export const calendarOperatorsGroup: {
        name: string;
        _type: "function";
        insertVal: string;
        value: DevExpress.Analytics.Criteria.FunctionOperatorType;
        type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
        localizationId: string;
    }[];
    export const timeIntervalOperatorsGroup: {
        name: string;
        _type: "function";
        insertVal: string;
        value: DevExpress.Analytics.Criteria.FunctionOperatorType;
        type: typeof DevExpress.Analytics.Criteria.FunctionOperatorType;
        localizationId: string;
    }[];
    export const listOperatorsGroup: {
        name: string;
        _type: "aggregate";
        value: string;
        insertVal: string;
        type: typeof DevExpress.Analytics.Criteria.AggregateOperand;
        localizationId: string;
    }[];
    export const groupOperatorsGroup: ({
        name: string;
        _type: "group";
        insertVal: string;
        value: DevExpress.Analytics.Criteria.GroupOperatorType;
        type: typeof DevExpress.Analytics.Criteria.GroupOperatorType;
        localizationId: string;
    } | {
        name: string;
        _type: "group";
        value: DevExpress.Analytics.Criteria.GroupOperatorType;
        reverse: true;
        type: typeof DevExpress.Analytics.Criteria.GroupOperatorType;
        localizationId: string;
    })[];
    export class TextAlignmentEditor extends EditorWithIcons {
        private _resetHorizontalValues;
        private _resetVerticalValues;
        setValue(name: any, type: any): void;
        updateModel(value: string): void;
        createViewModel(): DevExpress.Analytics.Widgets.IEditorViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<TextAlignmentEditor>): void;
        updateValue(): void;
        middle: boolean;
        center: boolean;
        justify: boolean;
    }
    export function registerBaseBinding(bindingName: string, optionsName?: string): void;
    export function addToBindingsCache(key: string, value: ($context: any, $element: any) => any): void;
    export function getFromCache(key: string): Function;
    export const availableUnits: {
        value: string;
        displayValue: string;
        localizationId: string;
    }[];
    export class FontModel extends BaseModel {
        private _toString;
        updateModel(value: string): void;
        updateValue: () => void;
        updateFont(newVal: string): void;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FontModel>): void;
        protected createModificatorsModel(): FontModificatorsModel;
        static doWithModel(font: string, callback: (model: FontModel) => void): string;
        constructor({ value, onValueChanged }: {
            value: string;
            onValueChanged?: (newVal: string) => void;
        });
        family: string;
        unit: string;
        size: number;
        isUpdateModel: boolean;
        modificators: FontModificatorsModel;
    }
    export class FontModificatorsModel extends BaseModel {
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FontModificatorsModel>): void;
        bold: boolean;
        italic: boolean;
        underline: boolean;
        strikeout: boolean;
    }
    export type EllipsisEditorOptions = DevExpress.ui.dxTextBox.Properties & {
        buttonAction?: () => void;
        openOnFieldClick?: boolean;
        value?: any;
    };
    export class dxEllipsisEditor extends dxTextBox<EllipsisEditorOptions> {
        _$button: DevExpress.Analytics.Internal.IJQueryWrapper;
        _$input: DevExpress.Analytics.Internal.IJQueryWrapper;
        _buttonIcon: HTMLElement;
        _$element: DevExpress.Analytics.Internal.IJQueryWrapper;
        _onClick: (e: Event) => void;
        _onHover: () => void;
        constructor(element: Element, options?: EllipsisEditorOptions);
        _init(): void;
        _render(): void;
        _updateWarningState(value?: unknown): void;
        _updateOptions(options: EllipsisEditorOptions): void;
        _updateButtonSize(): void;
        _renderButton(): void;
        _attachButtonEvents(): void;
        _removeCustomHoveredStyle(): void;
        _attachInputEvents(): void;
        _optionChanged(args: {
            name: string;
            value: any;
        }): void;
        buttonAction(e: Event): void;
    }
    export class dxFileImagePicker extends dxEllipsisEditor {
        constructor(element: any, options?: any);
        _getDisplayValue(): any;
        _handleResult(result: DevExpress.Analytics.Internal.IFileUploadResult): void;
        _renderInput(inputContainer: any): void;
        _attachButtonEvents(): void;
        _renderValue(): void;
    }
    export {};
    export {};
    export {};
    export class FilterEditorCodeCompletor extends CodeCompletor {
        filterEditorAvailable: {
            operators: Array<{
                name: string;
                insertVal: string;
                paramCount: number;
            }>;
            aggregate: Array<{
                name: string;
                insertVal: string;
            }>;
            functions: Array<{
                name: string;
                insertVal: string;
            }>;
        };
        constructor(options: ICodeCompletorOptions);
        getFunctionsCompletions(): any[];
        getAggregateCompletions(): any[];
        getOperatorCompletions(prefix: any): any[];
    }
    export interface IStandardPattern {
        type: string;
        value: any;
        patterns: Array<string>;
        localizationId?: string;
    }
    export const formatStringStandardPatterns: {
        [key: string]: IStandardPattern;
    };
    export class PopupComponentBase extends BaseModel {
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<PopupComponentBase>): void;
        private _component;
        getComponent(): DevExpress.ui.dxPopup<PopupProperties>;
        onContentReady: (e: DevExpress.ui.dxPopup.ContentReadyEvent) => void;
        hideOnOutsideClick: (e: {
            target: HTMLElement;
        }) => boolean;
        dispose(): void;
    }
    export class dxPopupWithAutoHeight extends dxPopup {
        _setContentHeight(): void;
    }
    export interface ITreeListBindingOptions {
        element: HTMLElement;
        values: ITreeListOptions;
        dragDropHandler?: DevExpress.Analytics.Internal.DragDropHandler;
        createChildContext: (viewModel: ITreeListItemViewModel) => void;
    }
    export function initTreeListBinding(bindingOptions: ITreeListBindingOptions): () => void;
    export {};
    export abstract class ReorderTreeListDragDropHelper extends Disposable {
        private dragHelperContent;
        protected _target: TreeListItemModel;
        protected _targetElement: HTMLElement;
        protected _draggable: TreeListItemModel;
        protected _draggableModel: any;
        protected _draggableParent: any;
        protected _targetModel: any;
        protected _getElementViewModel(item: TreeListItemModel): any;
        protected droppableClassName: string;
        protected approveClassName: string;
        protected classDropBefore: string;
        protected classDropAfter: string;
        started: boolean;
        dispose(): void;
        constructor(dragHelperContent: DevExpress.Analytics.Internal.DragHelperContent);
        protected isDragToBottom(): boolean;
        start(draggable: ITreeListItemViewModel | TreeListItemModel): void;
        canDrop(): boolean;
        abstract getSiblings(): any[];
        reorderSiblings(isDragToBottom?: boolean): void;
        clearDroppableClasses(): void;
        getDroppablePosition(): string;
        drag(elementModel: ITreeListItemViewModel | TreeListItemModel, element: HTMLElement): void;
        stop(): void;
        helper(draggable: ITreeListItemViewModel, event: Event): void;
        addDroppableClass(): void;
        protected _removeClass(target: HTMLElement): void;
    }
}
declare module DevExpress.Analytics.Elements {
    import IModelSerializer = DevExpress.Analytics.Utils.IModelSerializer;
    import BaseRenderingModel = DevExpress.Analytics.Serializer.Native.BaseRenderingModel;
    import IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel;
    import ISerializationInfoArray = DevExpress.Analytics.Utils.ISerializationInfoArray;
    import DerivedSource = DevExpress.Analytics.Serializer.Native.DerivedSource;
    import ISelectionTarget = DevExpress.Analytics.Internal.ISelectionTarget;
    import SurfaceSelection = DevExpress.Analytics.Internal.SurfaceSelection;
    import IUnitProperties = DevExpress.Analytics.Internal.IUnitProperties;
    import IValueAccessor = DevExpress.Analytics.Serializer.Native.IValueAccessor;
    import CssCalculator = DevExpress.Analytics.Internal.CssCalculator;
    import IStyleContainer = DevExpress.Analytics.Internal.IStyleContainer;
    import IHoverInfo = DevExpress.Analytics.Internal.IHoverInfo;
    import MeasureUnit = DevExpress.Analytics.Internal.MeasureUnit;
    import BaseEmptyModel = DevExpress.Analytics.Serializer.Native.BaseEmptyModel;
    import IModel = DevExpress.Analytics.Serializer.Native.IModel;
    import ChangeSignal = DevExpress.Analytics.Serializer.Native.ChangeSignal;
    import SubscribableProperty = DevExpress.Analytics.Serializer.Native.SubscribableProperty;
    import PropertyChangedEventArgs = DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs;
    import IControlPropertiesModel = DevExpress.Analytics.Internal.IControlPropertiesModel;
    import IModelAction = DevExpress.Analytics.Internal.IModelAction;
    import ISerializationInfo = DevExpress.Analytics.Utils.ISerializationInfo;
    import ControlsFactory = DevExpress.Analytics.Utils.ControlsFactory;
    export abstract class BaseSerializableModel<TViewModel extends DevExpress.Analytics.Serializer.Native.IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel> extends BaseRenderingModel<TViewModel> {
        protected modelSerializer: DevExpress.Analytics.Utils.IModelSerializer;
        rendersViewModel(): boolean;
        protected deserializeArrayProperty<TItem, K extends keyof this = keyof this>(propertyName: K, model: Record<string, object>, creator: (item: object) => TItem): void;
        protected resolveSerializer(serializer?: DevExpress.Analytics.Utils.IModelSerializer): DevExpress.Analytics.Utils.IModelSerializer;
    }
    export interface IArea {
        top?: number;
        left?: number;
        right?: number;
        bottom?: number;
        width?: number;
        height?: number;
    }
    export interface ISize {
        width: number;
        height: number;
        isPropertyDisabled: (name: string) => void;
        getDisabledPropertyDependencies?: (name: string) => DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getVisiblePropertyDependencies?: (name: string) => DevExpress.Analytics.Serializer.Native.DerivedSource[];
    }
    export const minSizeOptions: {
        coerce: (value: number) => number;
    };
    export class Size extends BaseSerializableModel implements ISize {
        static unitProperties: string[];
        constructor(width: any, height: number);
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        static fromString(value?: string): Size;
        toString(): string;
        isPropertyDisabled: (name: string) => any;
        isPropertyVisible: (name: string) => boolean;
        getDisabledPropertyDependencies: (name: string) => DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getVisiblePropertyDependencies: (name: string) => DevExpress.Analytics.Serializer.Native.DerivedSource[];
        width: number;
        height: number;
        _width: number;
        _height: number;
    }
    export interface IPoint {
        x: number;
        y: number;
    }
    export class Point extends BaseSerializableModel implements IPoint {
        static unitProperties: string[];
        constructor(x: number, y: number);
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        static fromString(value?: string): Point;
        toString(): string;
        x: number;
        y: number;
    }
    export interface IMargins {
        bottom: number;
        left: number;
        right: number;
        top: number;
    }
    export class Margins extends BaseSerializableModel implements IMargins {
        static defaultVal: string;
        static unitProperties: string[];
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        constructor(left: any, right: any, top: any, bottom: number);
        static fromString(value?: string): Margins;
        toString(): string;
        bottom: number;
        left: number;
        right: number;
        top: number;
    }
    export function compareSizes(firstSize: INumericSize, secondSize: INumericSize): boolean;
    export interface INumericSize {
        width: number;
        height: number;
    }
    export class PaddingModel extends BaseRenderingModel<DevExpress.Analytics.Serializer.Native.IViewModel> {
        left: number;
        right: number;
        top: number;
        bottom: number;
        dpi: number;
        static defaultVal: string;
        static unitProperties: readonly [
            "left",
            "right",
            "top",
            "bottom"
        ];
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        resetValue(): void;
        isEmpty(): boolean;
        getModifiedPropertyDependencies(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getHighlightedPropertyDependencies: (name: string) => DevExpress.Analytics.Serializer.Native.DerivedSource[];
        isPropertyHighlighted: (name: string) => boolean;
        applyFromString(value: string): this;
        static from(val: any, _serializer?: DevExpress.Analytics.Utils.IModelSerializer): PaddingModel;
        static create(): PaddingModel;
        toString(): string;
        _toString(inner?: boolean): string;
        constructor(left?: number, right?: number, top?: number, bottom?: number, dpi?: number);
        _isUpdating: boolean;
        _left: number;
        _top: number;
        _right: number;
        _bottom: number;
        all: number;
    }
    export interface ISurfacePosition {
        top: number;
        left: number;
        width: number;
        height: number;
        lineHeight: number;
    }
    export interface ISurfaceAreaViewModel extends IViewModel {
        position: ISurfacePosition;
        template?: string;
        selectiontemplate?: string;
        templateName?: string;
        selected?: boolean;
        clickHandler?: (selection: DevExpress.Analytics.Internal.SurfaceSelection, e: PointerEvent) => void;
        reportContextMenuHandler?: (selection: DevExpress.Analytics.Internal.SurfaceSelection, e: PointerEvent) => void;
        selectionTemplate?: string;
        vrulerTemplate?: string;
        leftMarginTemplate?: string;
        leftMarginSelectionTemplate?: string;
    }
    export interface ISurfaceElementViewModel extends ISurfaceAreaViewModel {
        css: Record<string, string>;
        contentCss: Record<string, string>;
        selected: boolean;
        focused: boolean;
        isSelected: boolean;
        locked: boolean;
        underCursor: DevExpress.Analytics.Internal.IHoverInfo;
    }
    export interface ISurfaceContext {
        measureUnit: DevExpress.Analytics.Internal.MeasureUnit;
        measureUnitAccessor?: DevExpress.Analytics.Serializer.Native.IValueAccessor<MeasureUnit>;
        pageWidth?: number;
        pageHeight?: number;
        snapGridSize?: number;
        snappingMode?: string;
        margins?: IMargins;
        zoom?: number;
        zoomAccessor?: DevExpress.Analytics.Serializer.Native.IValueAccessor<number>;
        dpi?: number;
        isFit?: (dropTarget: DevExpress.Analytics.Internal.ISelectionTarget) => boolean;
        rtl?: boolean;
        _unitAbsoluteRect?: IArea;
    }
    export class SurfaceZoom extends BaseEmptyModel {
        constructor(value?: number);
        zoom: number;
    }
    export class SurfaceElementArea<M extends ElementModel<T>, T extends string = string> extends BaseRenderingModel<DevExpress.Analytics.Serializer.Native.IViewModel> {
        deferredUpdateViewModel(): boolean;
        _control: M;
        _width: number;
        _height: number;
        _x: number;
        _y: number;
        _context: ISurfaceContext;
        _createSurface: (item: ElementModel) => any;
        protected unitPropertySources(propertyName: string): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        protected containerSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        private installUnitProperty;
        private unitPixels;
        private peekUnitValue;
        private _getX;
        private _setX;
        getRoot(): ISurfaceContext;
        preInitProperties(control: M, context: ISurfaceContext, unitProperties: DevExpress.Analytics.Internal.IUnitProperties<M>): void;
        constructor(control: M, context: ISurfaceContext, unitProperties: DevExpress.Analytics.Internal.IUnitProperties<M>);
        private updateGeometry;
        private writeRect;
        createViewModel(): ISurfaceAreaViewModel;
        position: ISurfacePosition;
        _rect: IArea;
        rect: IArea;
        container: SurfaceElementArea<ElementModel>;
        protected readContainer(): SurfaceElementArea<ElementModel>;
        beforeRectUpdated(rect: any): any;
        rtlLayout(): boolean;
        getControlModel(): M;
    }
    export class SurfaceElementBase<M extends (ElementModel<T> & DevExpress.Analytics.Internal.IStyleContainer), T extends string = string> extends SurfaceElementArea<M> implements ISelectionTarget<T> {
        context: ISurfaceContext;
        constructor(control: M, context: ISurfaceContext, unitProperties: DevExpress.Analytics.Internal.IUnitProperties<M>);
        protected layoutDirectionChanged: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        createViewModel(): ISurfaceElementViewModel;
        focused: boolean;
        selected: boolean;
        isSelected: boolean;
        private selectionChildrenName;
        private readSelectionChildren;
        private readIsSelected;
        private isSelectedSources;
        cssCalculator: DevExpress.Analytics.Internal.CssCalculator;
        underCursor: DevExpress.Analytics.Internal.IHoverInfo;
        _getParent(): any;
        get parent(): any;
        checkParent(surfaceParent: DevExpress.Analytics.Internal.ISelectionTarget<T>): boolean;
        allowMultiselect: boolean;
        css: Record<string, string>;
        contentCss: Record<string, string>;
        protected readCss(): Record<string, string>;
        protected readContentCss(): Record<string, string>;
        protected cssSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        _getChildrenHolderName(): string;
        protected getChildrenCollectionSource(): DevExpress.Analytics.Serializer.Native.SubscribableProperty;
        private childrenCollectionName;
        private childrenCollectionOwner;
        getChildrenCollection(): any[];
        protected childrenCollectionChanged: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        absolutePosition: Point;
        protected absolutePositionSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        protected readAbsoluteRect(): IArea;
        updateAbsolutePosition(): void;
        canDrop(): boolean;
        canDropSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        afterUpdateAbsolutePosition(): void;
        findNextSelection(): DevExpress.Analytics.Internal.ISelectionTarget<T>;
        childrenGeometryChanged: (callback: () => void) => () => void;
        private childrenGeometrySources;
        absoluteRect: IArea;
        getUsefulRect: () => IArea;
        locked: boolean;
    }
    export function geometrySourcesOf(model: DevExpress.Analytics.Serializer.Native.IModel & {
        size?: ISize;
        location?: IPoint;
        parentModel?: unknown;
    }): DevExpress.Analytics.Serializer.Native.DerivedSource[];
    export interface IRectangleViewModel extends IViewModel {
        left: number;
        top: number;
        width: number;
        height: number;
        className: string;
    }
    export class Rectangle<TViewModel extends IRectangleViewModel = IRectangleViewModel> extends BaseRenderingModel<TViewModel> {
        deferredUpdateViewModel(): boolean;
        constructor(left?: number, top?: number, width?: number, height?: number);
        left: number;
        top: number;
        width: number;
        height: number;
        className: string;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<Rectangle<TViewModel>>): void;
        createViewModel(): TViewModel;
    }
    export interface IElementMetadata {
        info: DevExpress.Analytics.Utils.ISerializationInfoArray;
        surfaceType: any;
        type?: any;
        nonToolboxItem?: boolean;
        isToolboxItem?: boolean;
        toolboxIndex?: number;
        defaultVal?: {};
        group?: string;
        size?: string;
        isContainer?: boolean;
        isCopyDeny?: boolean;
        isPasteDeny?: boolean;
        isDeleteDeny?: boolean;
        popularProperties?: string[];
        canDrop?: (dropTarget: DevExpress.Analytics.Internal.ISelectionTarget, dragFrom?: ElementModel) => boolean;
        elementActionsTypes?: any;
        parentType?: string;
        displayName?: string;
    }
    export interface IElementModel<T extends string = string> {
        controlType: T;
        name: string;
        parentModel: IElementModel<T>;
        addChild: (element: IElementModel<T>) => void;
        addChilds: (array: IElementModel<T>[]) => void;
        removeChild: (element: IElementModel<T>) => void;
        removeChilds: (array: IElementModel<T>[]) => void;
        onDelete: () => void;
        onAdd: () => void;
        getNearestParent: (dropTarget: IElementModel<T>) => IElementModel<T>;
    }
    export class PropertyModificationModel extends BaseSerializableModel implements IControlPropertiesModel {
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        getPropertyInfo(propertyName: string): DevExpress.Analytics.Utils.ISerializationInfo;
        getPropertyDefaultValue(propertyName: string): any;
        protected _getModifiedPropertyName(name: string): string;
        isPropertyModified(name: string): any;
        getModifiedPropertyDependencies(name: string): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        private comparedFieldSources;
    }
    export class ElementModel<T extends string = string> extends PropertyModificationModel implements IElementModel<T>, IControlPropertiesModel {
        protected _resetProperty(propertyName: string): void;
        private isComplexEngineProperty;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        createControl(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer): IElementModel<string>;
        protected assignChildArray<TChild extends IElementModel<T>, K extends keyof this & string = keyof this & string>(propertyName: K, model: any, creator: (item: any) => TChild): void;
        dispose(): void;
        beforeDeserialize(model: any, parent: ElementModel<T>, serializer?: DevExpress.Analytics.Utils.IModelSerializer): void;
        afterDeserialize(model: any, parent: ElementModel<T>, serializer?: DevExpress.Analytics.Utils.IModelSerializer): void;
        protected displayNameSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        constructor(model: any, parent: ElementModel<T>, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        getNearestParent(target: IElementModel<T>): IElementModel<T>;
        getControlInfo(): {
            [key in string | T]?: IElementMetadata;
        }[T | "Unknown"];
        getMetaData(): {
            isContainer: boolean;
            isCopyDeny: boolean;
            isDeleteDeny: boolean;
            canDrop: (dropTarget: DevExpress.Analytics.Internal.ISelectionTarget<string>, dragFrom?: ElementModel<string>) => boolean;
            isPasteDeny: boolean;
        };
        name: string;
        displayName?: string;
        protected getDisplayName(): string;
        controlType: T;
        createChild(info: {}): ElementModel<T>;
        removeChilds(controls: ElementModel<T>[]): void;
        addChilds(controls: ElementModel<T>[]): void;
        removeChild(control: ElementModel<T>): void;
        addChild(control: ElementModel<T>): void;
        isPropertyVisible(name: string): boolean;
        isPropertyDisabled(name: string): boolean;
        getVisiblePropertyDependencies(name: string): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getDisabledPropertyDependencies(name: string): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getInfoPropertyDependencies(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getPathPropertyDependencies(name: string): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getHighlightedPropertyDependencies(name: string): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        getControlFactory(): DevExpress.Analytics.Utils.ControlsFactory<T>;
        resetValue: (propertyName: string) => void;
        isResettableProperty(propertyName: string): boolean;
        surface: any;
        controls?: ElementModel<T>[];
        parentModel: ElementModel<T>;
        _getRoot(): ElementModel<T>;
        readonly rootChanged: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        rootSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        get root(): ElementModel<T>;
        rtl(): boolean;
        onDelete(): void;
        onAdd(): void;
        actions: DevExpress.Analytics.Internal.IModelAction[];
        actionProviders: any[];
        update: boolean;
        rightToLeft?: string;
    }
    export class SerializableModel<TViewModel extends DevExpress.Analytics.Serializer.Native.IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel> extends BaseSerializableModel<TViewModel> implements IControlPropertiesModel {
        preInitProperties(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer, info?: DevExpress.Analytics.Utils.ISerializationInfoArray): void;
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer, info?: DevExpress.Analytics.Utils.ISerializationInfoArray);
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
    }
}
declare module DevExpress.Analytics.Criteria {
    import CriteriaProcessType = DevExpress.Analytics.Criteria.Utils.CriteriaProcessType;
    import ICriteriaChangeOperator = DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator;
    import ICriteriaOperatorVisitor = DevExpress.Analytics.Criteria.Utils.ICriteriaOperatorVisitor;
    import IPropertyLocation = DevExpress.Analytics.Criteria.Utils.IPropertyLocation;
    export enum UnaryOperatorType {
        Minus = 0,
        Plus = 1,
        BitwiseNot = 2,
        Not = 3,
        IsNull = 4
    }
    export interface IUnaryOperatorOptions {
        operatorType: UnaryOperatorType;
        operator: CriteriaOperator;
    }
    export interface IAggregateOperandOptions {
        property: CriteriaOperator;
        aggregatedExpression: CriteriaOperator[];
        aggregateType: string;
        condition: any;
    }
    export interface IBetweenOperatorOptions {
        property: CriteriaOperator;
        begin: CriteriaOperator;
        end: CriteriaOperator;
    }
    export enum BinaryOperatorType {
        Equal = 0,
        NotEqual = 1,
        Greater = 2,
        Less = 3,
        LessOrEqual = 4,
        GreaterOrEqual = 5,
        Like = 6,
        BitwiseAnd = 7,
        BitwiseOr = 8,
        BitwiseXor = 9,
        Divide = 10,
        Modulo = 11,
        Multiply = 12,
        Plus = 13,
        Minus = 14
    }
    export interface IBinaryOperatorOptions {
        left: CriteriaOperator;
        right: CriteriaOperator;
        operatorType: BinaryOperatorType;
    }
    export enum FunctionOperatorType {
        None = 0,
        Custom = 1,
        CustomNonDeterministic = 2,
        Iif = 3,
        IsNull = 4,
        IsNullOrEmpty = 5,
        Trim = 6,
        Len = 7,
        Substring = 8,
        Upper = 9,
        Lower = 10,
        Concat = 11,
        Ascii = 12,
        Char = 13,
        ToStr = 14,
        Replace = 15,
        Reverse = 16,
        Insert = 17,
        CharIndex = 18,
        Remove = 19,
        Abs = 20,
        Sqr = 21,
        Cos = 22,
        Sin = 23,
        Atn = 24,
        Exp = 25,
        Log = 26,
        Rnd = 27,
        Tan = 28,
        Power = 29,
        Sign = 30,
        Round = 31,
        Ceiling = 32,
        Floor = 33,
        Max = 34,
        Min = 35,
        Acos = 36,
        Asin = 37,
        Atn2 = 38,
        BigMul = 39,
        Cosh = 40,
        Log10 = 41,
        Sinh = 42,
        Tanh = 43,
        PadLeft = 44,
        PadRight = 45,
        StartsWith = 46,
        EndsWith = 47,
        Contains = 48,
        ToInt = 49,
        ToLong = 50,
        ToFloat = 51,
        ToDouble = 52,
        ToDecimal = 53,
        LocalDateTimeThisYear = 54,
        LocalDateTimeThisMonth = 55,
        LocalDateTimeLastWeek = 56,
        LocalDateTimeThisWeek = 57,
        LocalDateTimeYesterday = 58,
        LocalDateTimeToday = 59,
        LocalDateTimeNow = 60,
        LocalDateTimeTomorrow = 61,
        LocalDateTimeDayAfterTomorrow = 62,
        LocalDateTimeNextWeek = 63,
        LocalDateTimeTwoWeeksAway = 64,
        LocalDateTimeNextMonth = 65,
        LocalDateTimeNextYear = 66,
        LocalDateTimeTwoMonthsAway = 67,
        LocalDateTimeTwoYearsAway = 68,
        LocalDateTimeLastMonth = 69,
        LocalDateTimeLastYear = 70,
        LocalDateTimeYearBeforeToday = 71,
        IsOutlookIntervalBeyondThisYear = 72,
        IsOutlookIntervalLaterThisYear = 73,
        IsOutlookIntervalLaterThisMonth = 74,
        IsOutlookIntervalNextWeek = 75,
        IsOutlookIntervalLaterThisWeek = 76,
        IsOutlookIntervalTomorrow = 77,
        IsOutlookIntervalToday = 78,
        IsOutlookIntervalYesterday = 79,
        IsOutlookIntervalEarlierThisWeek = 80,
        IsOutlookIntervalLastWeek = 81,
        IsOutlookIntervalEarlierThisMonth = 82,
        IsOutlookIntervalEarlierThisYear = 83,
        IsOutlookIntervalPriorThisYear = 84,
        IsThisWeek = 85,
        IsThisMonth = 86,
        IsThisYear = 87,
        IsNextMonth = 88,
        IsNextYear = 89,
        IsLastMonth = 90,
        IsLastYear = 91,
        IsYearToDate = 92,
        IsSameDay = 93,
        InRange = 94,
        InDateRange = 95,
        IsJanuary = 96,
        IsFebruary = 97,
        IsMarch = 98,
        IsApril = 99,
        IsMay = 100,
        IsJune = 101,
        IsJuly = 102,
        IsAugust = 103,
        IsSeptember = 104,
        IsOctober = 105,
        IsNovember = 106,
        IsDecember = 107,
        DateDiffTick = 108,
        DateDiffSecond = 109,
        DateDiffMilliSecond = 110,
        DateDiffMinute = 111,
        DateDiffHour = 112,
        DateDiffDay = 113,
        DateDiffMonth = 114,
        DateDiffYear = 115,
        GetDate = 116,
        GetMilliSecond = 117,
        GetSecond = 118,
        GetMinute = 119,
        GetHour = 120,
        GetDay = 121,
        GetMonth = 122,
        GetYear = 123,
        GetDayOfWeek = 124,
        GetDayOfYear = 125,
        GetTimeOfDay = 126,
        Now = 127,
        UtcNow = 128,
        Today = 129,
        TruncateToMinute = 130,
        IsSameHour = 131,
        IsSameTime = 132,
        BeforeMidday = 133,
        AfterMidday = 134,
        IsNight = 135,
        IsMorning = 136,
        IsAfternoon = 137,
        IsEvening = 138,
        IsLastHour = 139,
        IsThisHour = 140,
        IsNextHour = 141,
        IsWorkTime = 142,
        IsFreeTime = 143,
        IsLunchTime = 144,
        AddTimeSpan = 145,
        AddTicks = 146,
        AddMilliSeconds = 147,
        AddSeconds = 148,
        AddMinutes = 149,
        AddHours = 150,
        AddDays = 151,
        AddMonths = 152,
        AddYears = 153,
        DateTimeFromParts = 154,
        DateOnlyFromParts = 155,
        TimeOnlyFromParts = 156,
        LocalDateTimeOffsetThisYear = 157,
        LocalDateTimeOffsetThisMonth = 158,
        LocalDateTimeOffsetLastWeek = 159,
        LocalDateTimeOffsetThisWeek = 160,
        LocalDateTimeOffsetYesterday = 161,
        LocalDateTimeOffsetToday = 162,
        LocalDateTimeOffsetNow = 163,
        LocalDateTimeOffsetTomorrow = 164,
        LocalDateTimeOffsetDayAfterTomorrow = 165,
        LocalDateTimeOffsetNextWeek = 166,
        LocalDateTimeOffsetTwoWeeksAway = 167,
        LocalDateTimeOffsetNextMonth = 168,
        LocalDateTimeOffsetNextYear = 169,
        LocalDateTimeOffsetTwoMonthsAway = 170,
        LocalDateTimeOffsetTwoYearsAway = 171,
        LocalDateTimeOffsetLastMonth = 172,
        LocalDateTimeOffsetLastYear = 173,
        LocalDateTimeOffsetYearBeforeToday = 174,
        GetOffset = 175,
        GetOffsetTimeSpan = 176,
        SwitchOffset = 177,
        ToDateTime = 178,
        ToDateTimeOffset = 179,
        ConvertToTimeZone = 180,
        DateTimeOffsetFromParts = 181
    }
    export interface IFunctionOperatorProperties {
        operatorType: FunctionOperatorType;
        operands: any[];
    }
    export enum GroupOperatorType {
        And = 0,
        Or = 1
    }
    export interface IGroupOperatorOptions {
        operation: GroupOperatorType;
        operands: Array<CriteriaOperator>;
    }
    export interface IInOperatorOptions {
        criteriaOperator: CriteriaOperator;
        operands: any[];
    }
    export interface IJoinOperandOptions {
        joinTypeName: string;
        condition: CriteriaOperator;
        type: string;
        aggregated: CriteriaOperator;
    }
    export interface IOperandParameterOptions {
        parameterName?: string;
        value?: string;
    }
    export interface IOperandPropertyOptions {
        propertyName: string;
        startColumn: any;
        startLine: any;
        originalPropertyLength: any;
        circumflex: boolean;
    }
    export interface IOperandValueOptions {
        value: any;
        isSomeType?: boolean;
    }
    type CriteriaFactory = {
        [k in keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType]?: (options?: DevExpress.Analytics.Criteria.Utils.CriteriaProcessType[k]) => CriteriaOperator;
    };
    type CriteriaChangeFactory = {
        [k in keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType]?: (options?: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator) => CriteriaOperator;
    };
    export class CriteriaOperatorPreprocessor {
        _factory: CriteriaFactory;
        _changeTypeFactory: CriteriaChangeFactory;
        _func: Array<(currentOperand: CriteriaOperator, options: {
            operatorType: string;
            options: any;
        }) => CriteriaOperator>;
        constructor();
        addListener(func: (currentOperand: CriteriaOperator, options: {
            operatorType: string;
            options: any;
        }) => CriteriaOperator): void;
        removeListener(func: (currentOperand: CriteriaOperator, options: {
            operatorType: string;
            options: any;
        }) => CriteriaOperator): void;
        register<K extends keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType>(operatorType: K, create: (options: DevExpress.Analytics.Criteria.Utils.CriteriaProcessType[K]) => CriteriaOperator, changeType?: (changeOperator: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator) => CriteriaOperator): void;
        process<K extends keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType>(operatorType: K, options?: DevExpress.Analytics.Criteria.Utils.CriteriaProcessType[K]): CriteriaOperator;
        changeByType(value: DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator): CriteriaOperator;
    }
    export const criteriaCreator: CriteriaOperatorPreprocessor;
    export {};
    export class UnaryOperator extends CriteriaOperator {
        constructor(operatorType: UnaryOperatorType, operand: CriteriaOperator);
        get leftPart(): CriteriaOperator;
        operand: CriteriaOperator;
        operatorType: UnaryOperatorType;
        assignFrom(criteriaOperator: CriteriaOperator): void;
        get displayType(): string;
        get enumType(): typeof UnaryOperatorType;
        type: keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType;
        accept(visitor: DevExpress.Analytics.Criteria.Utils.ICriteriaOperatorVisitor): any;
    }
    export class AggregateOperand extends CriteriaOperator {
        constructor(property: CriteriaOperator, aggregatedExpression: CriteriaOperator[], aggregateType: string, condition: CriteriaOperator);
        get displayType(): string;
        get enumType(): typeof AggregateOperand;
        get leftPart(): CriteriaOperator;
        children(): CriteriaOperator[];
        change: (operationType: any, item: CriteriaOperator) => CriteriaOperator;
        assignLeftPart: (criteriaOperator: CriteriaOperator) => void;
        accept(visitor: DevExpress.Analytics.Criteria.Utils.ICriteriaOperatorVisitor): CriteriaOperator;
        property: CriteriaOperator;
        condition: CriteriaOperator;
        operatorType: string;
        aggregatedExpression: CriteriaOperator;
        customAggregatedExpression: CriteriaOperator[];
        type: keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType;
    }
    export class BetweenOperator extends CriteriaOperator {
        constructor(property: CriteriaOperator, begin: CriteriaOperator, end: CriteriaOperator);
        property: CriteriaOperator;
        begin: CriteriaOperator;
        end: CriteriaOperator;
        get leftPart(): CriteriaOperator;
        get rightPart(): CriteriaOperator[];
        assignLeftPart: (criteriaOperator: CriteriaOperator) => void;
        assignRightPart: (criteriaOperator: CriteriaOperator) => void;
        get displayType(): string;
        operatorType: string;
        get enumType(): typeof BetweenOperator;
        type: keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType;
        accept(visitor: DevExpress.Analytics.Criteria.Utils.ICriteriaOperatorVisitor): any;
    }
    export class BinaryOperator extends CriteriaOperator {
        constructor(left: CriteriaOperator, right: CriteriaOperator, operatorType: BinaryOperatorType);
        get leftPart(): CriteriaOperator;
        get rightPart(): CriteriaOperator;
        assignLeftPart: (criteriaOperator: CriteriaOperator) => void;
        assignRightPart: (criteriaOperator: CriteriaOperator) => void;
        leftOperand: CriteriaOperator;
        rightOperand: CriteriaOperator;
        operatorType: BinaryOperatorType;
        get displayType(): string;
        get enumType(): typeof BinaryOperatorType;
        type: keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType;
        accept(visitor: DevExpress.Analytics.Criteria.Utils.ICriteriaOperatorVisitor): any;
    }
    export class ConstantValue extends OperandValue {
        constructor(value: any, specifics?: string);
        type: keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType;
        accept(visitor: DevExpress.Analytics.Criteria.Utils.ICriteriaOperatorVisitor): CriteriaOperator;
    }
    export class FunctionOperator extends CriteriaOperator {
        constructor(operatorType: FunctionOperatorType, operands: CriteriaOperator[]);
        toString: (reverse: boolean) => string;
        operatorType: FunctionOperatorType;
        assignLeftPart: (criteriaOperator: CriteriaOperator) => void;
        assignRightPart: (criteriaOperator: CriteriaOperator) => void;
        get leftPart(): CriteriaOperator;
        get rightPart(): CriteriaOperator[];
        get displayType(): string;
        get enumType(): typeof FunctionOperatorType;
        operands: any[];
        type: keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType;
        accept(visitor: DevExpress.Analytics.Criteria.Utils.ICriteriaOperatorVisitor): any;
    }
    export class GroupOperator extends CriteriaOperator {
        constructor(operation: GroupOperatorType, operands: Array<CriteriaOperator>);
        static combine(operation: GroupOperatorType, operands: Array<CriteriaOperator>): CriteriaOperator;
        create: (isGroup: boolean, property: CriteriaOperator, specifics?: string) => CriteriaOperator;
        change: (operationType: any, item: any, incorrectSpecificsForAggregate?: boolean) => CriteriaOperator;
        remove: (operator: CriteriaOperator) => void;
        operatorType: GroupOperatorType;
        assignLeftPart: (operator: CriteriaOperator) => void;
        children(): CriteriaOperator[];
        get displayType(): string;
        get enumType(): typeof GroupOperatorType;
        operands: any[];
        type: keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType;
        accept(visitor: DevExpress.Analytics.Criteria.Utils.ICriteriaOperatorVisitor): CriteriaOperator | GroupOperator;
    }
    export class InOperator extends CriteriaOperator {
        constructor(criteriaOperator: CriteriaOperator, operands: CriteriaOperator[]);
        get leftPart(): CriteriaOperator;
        get rightPart(): CriteriaOperator[];
        assignLeftPart: (criteriaOperator: CriteriaOperator) => void;
        assignRightPart: (criteriaOperator: CriteriaOperator) => void;
        criteriaOperator: CriteriaOperator;
        get displayType(): string;
        operatorType: string;
        get enumType(): typeof InOperator;
        type: keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType;
        operands: any[];
        accept(visitor: DevExpress.Analytics.Criteria.Utils.ICriteriaOperatorVisitor): any;
    }
    export class OperandProperty extends CriteriaOperator {
        constructor(propertyName?: string, startColumn?: number, startLine?: number, originalPropertyLength?: number, circumflex?: boolean);
        get displayType(): string;
        propertyName: string;
        originalPropertyLength: number;
        type: keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType;
        circumflex: boolean;
        startPosition: {
            line: number;
            column: number;
        };
        accept(visitor: DevExpress.Analytics.Criteria.Utils.ICriteriaOperatorVisitor): CriteriaOperator;
    }
    export class JoinOperand extends CriteriaOperator {
        constructor(joinTypeName: string, condition: CriteriaOperator, type: string, aggregated: CriteriaOperator);
        static joinOrAggregate(collectionProperty: OperandProperty, condition: CriteriaOperator, type: string, aggregated: CriteriaOperator[]): CriteriaOperator;
        joinTypeName: string;
        condition: CriteriaOperator;
        operatorType: string;
        aggregatedExpression: CriteriaOperator;
        type: keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType;
        accept(visitor: DevExpress.Analytics.Criteria.Utils.ICriteriaOperatorVisitor): any;
    }
    export class CriteriaOperator {
        get displayType(): string;
        get enumType(): any;
        operatorType: any;
        type: keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType | string;
        operands: any;
        create: (operatorType: any, field: CriteriaOperator) => CriteriaOperator;
        remove: (operand: CriteriaOperator) => void;
        change: (operandType: any, operand: CriteriaOperator, incorrectSpecificsForAggregate: boolean) => CriteriaOperator;
        changeValue: (operand: CriteriaOperator, reverse: boolean, location: DevExpress.Analytics.Criteria.Utils.IPropertyLocation) => CriteriaOperator;
        changeValueType: (type: any, location: DevExpress.Analytics.Criteria.Utils.IPropertyLocation) => CriteriaOperator;
        assignLeftPart: (criteriaOperator: CriteriaOperator | CriteriaOperator[]) => void;
        assignRightPart: (criteriaOperator: CriteriaOperator | CriteriaOperator[]) => void;
        assignType: (type: string) => void;
        get leftPart(): CriteriaOperator | CriteriaOperator[];
        get rightPart(): CriteriaOperator | CriteriaOperator[];
        assignFrom(criteriaOperator: CriteriaOperator, incorrectSpecificsForAggregate?: boolean, needAssignRightPart?: boolean): void;
        children(): CriteriaOperator[];
        accept(visitor: DevExpress.Analytics.Criteria.Utils.ICriteriaOperatorVisitor): CriteriaOperator;
    }
    export const ENUM_TYPE_SEPARATOR = ",";
    export class OperandValue extends CriteriaOperator {
        private _processStringValue;
        constructor(value?: any, isSomeType?: boolean);
        get displayType(): string;
        accept(visitor: DevExpress.Analytics.Criteria.Utils.ICriteriaOperatorVisitor): CriteriaOperator;
        value: any;
        type: keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType;
        specifics: string;
    }
    export class OperandParameter extends OperandValue {
        constructor(parameterName?: string, value?: string);
        get displayType(): string;
        parameterName: string;
        type: keyof DevExpress.Analytics.Criteria.Utils.CriteriaProcessType;
        accept(visitor: DevExpress.Analytics.Criteria.Utils.ICriteriaOperatorVisitor): any;
    }
    export function parse(criteria: string): any;
    export const criteriaparser: {
        parse: (criteria: string) => any;
    };
}
declare module DevExpress.Analytics.Criteria.Utils {
    import IAggregateOperandOptions = DevExpress.Analytics.Criteria.IAggregateOperandOptions;
    import IBetweenOperatorOptions = DevExpress.Analytics.Criteria.IBetweenOperatorOptions;
    import IBinaryOperatorOptions = DevExpress.Analytics.Criteria.IBinaryOperatorOptions;
    import IFunctionOperatorProperties = DevExpress.Analytics.Criteria.IFunctionOperatorProperties;
    import IGroupOperatorOptions = DevExpress.Analytics.Criteria.IGroupOperatorOptions;
    import IInOperatorOptions = DevExpress.Analytics.Criteria.IInOperatorOptions;
    import IJoinOperandOptions = DevExpress.Analytics.Criteria.IJoinOperandOptions;
    import IOperandParameterOptions = DevExpress.Analytics.Criteria.IOperandParameterOptions;
    import IOperandPropertyOptions = DevExpress.Analytics.Criteria.IOperandPropertyOptions;
    import IUnaryOperatorOptions = DevExpress.Analytics.Criteria.IUnaryOperatorOptions;
    import IOperandValueOptions = DevExpress.Analytics.Criteria.IOperandValueOptions;
    import AggregateOperand = DevExpress.Analytics.Criteria.AggregateOperand;
    import BetweenOperator = DevExpress.Analytics.Criteria.BetweenOperator;
    import BinaryOperator = DevExpress.Analytics.Criteria.BinaryOperator;
    import ConstantValue = DevExpress.Analytics.Criteria.ConstantValue;
    import CriteriaOperator = DevExpress.Analytics.Criteria.CriteriaOperator;
    import FunctionOperator = DevExpress.Analytics.Criteria.FunctionOperator;
    import GroupOperator = DevExpress.Analytics.Criteria.GroupOperator;
    import InOperator = DevExpress.Analytics.Criteria.InOperator;
    import JoinOperand = DevExpress.Analytics.Criteria.JoinOperand;
    import OperandParameter = DevExpress.Analytics.Criteria.OperandParameter;
    import OperandProperty = DevExpress.Analytics.Criteria.OperandProperty;
    import UnaryOperator = DevExpress.Analytics.Criteria.UnaryOperator;
    import OperandValue = DevExpress.Analytics.Criteria.OperandValue;
    export type CriteriaProcessType = {
        "join": Partial<DevExpress.Analytics.Criteria.IJoinOperandOptions>;
        "between": Partial<DevExpress.Analytics.Criteria.IBetweenOperatorOptions>;
        "property": Partial<DevExpress.Analytics.Criteria.IOperandPropertyOptions>;
        "parameter": Partial<DevExpress.Analytics.Criteria.IOperandParameterOptions>;
        "value": Partial<DevExpress.Analytics.Criteria.IOperandValueOptions>;
        "in": Partial<DevExpress.Analytics.Criteria.IInOperatorOptions>;
        "function": Partial<DevExpress.Analytics.Criteria.IFunctionOperatorProperties>;
        "unary": Partial<DevExpress.Analytics.Criteria.IUnaryOperatorOptions>;
        "group": Partial<DevExpress.Analytics.Criteria.IGroupOperatorOptions>;
        "binary": Partial<DevExpress.Analytics.Criteria.IBinaryOperatorOptions>;
        "const": Partial<DevExpress.Analytics.Criteria.IOperandValueOptions>;
        "aggregate": Partial<DevExpress.Analytics.Criteria.IAggregateOperandOptions>;
        "default": any;
    };
    export interface ICriteriaChangeOperator {
        name: string;
        value: any;
        type: any;
        _type: keyof CriteriaProcessType;
        hidden?: boolean;
        reverse?: boolean;
        localizationId?: string;
        insertVal?: string;
        displayText?: string;
        paramCount?: number;
        emptyRightPart?: boolean;
    }
    export const operatorTokens: {
        Plus: string;
        Minus: string;
        Equal: string;
        NotEqual: string;
        Greater: string;
        Less: string;
        LessOrEqual: string;
        GreaterOrEqual: string;
        Divide: string;
        BitwiseAnd: string;
        BitwiseOr: string;
        BitwiseXor: string;
        Modulo: string;
        Multiply: string;
    };
    export interface ICriteriaOperatorVisitor {
        visitGroupOperator?: (element: DevExpress.Analytics.Criteria.GroupOperator) => DevExpress.Analytics.Criteria.CriteriaOperator;
        visitOperandProperty?: (element: DevExpress.Analytics.Criteria.OperandProperty) => DevExpress.Analytics.Criteria.CriteriaOperator;
        visitConstantValue?: (element: DevExpress.Analytics.Criteria.ConstantValue) => DevExpress.Analytics.Criteria.CriteriaOperator;
        visitOperandParameter?: (element: DevExpress.Analytics.Criteria.OperandParameter) => DevExpress.Analytics.Criteria.CriteriaOperator;
        visitOperandValue?: (element: DevExpress.Analytics.Criteria.OperandValue) => DevExpress.Analytics.Criteria.CriteriaOperator;
        visitAggregateOperand?: (element: DevExpress.Analytics.Criteria.AggregateOperand) => DevExpress.Analytics.Criteria.CriteriaOperator;
        visitJoinOperand?: (element: DevExpress.Analytics.Criteria.JoinOperand) => DevExpress.Analytics.Criteria.CriteriaOperator;
        visitBetweenOperator?: (element: DevExpress.Analytics.Criteria.BetweenOperator) => DevExpress.Analytics.Criteria.CriteriaOperator;
        visitInOperator?: (element: DevExpress.Analytics.Criteria.InOperator) => DevExpress.Analytics.Criteria.CriteriaOperator;
        visitBinaryOperator?: (element: DevExpress.Analytics.Criteria.BinaryOperator) => DevExpress.Analytics.Criteria.CriteriaOperator;
        visitUnaryOperator?: (element: DevExpress.Analytics.Criteria.UnaryOperator) => DevExpress.Analytics.Criteria.CriteriaOperator;
        visitFunctionOperator?: (element: DevExpress.Analytics.Criteria.FunctionOperator) => DevExpress.Analytics.Criteria.CriteriaOperator;
    }
    export interface IPropertyLocation {
        index?: number;
        name?: string;
    }
    export function criteriaForEach(operator: DevExpress.Analytics.Criteria.CriteriaOperator, callback: (operator: DevExpress.Analytics.Criteria.CriteriaOperator, path?: any) => void, path?: string): void;
    export interface _IToken {
        type: string;
        val?: string;
        start: number;
        end: number;
    }
    export class MachineState {
        private tokenName;
        private alphabet;
        private startTerm;
        private endTerm;
        private tokenLength;
        isActiveState: boolean;
        tokens: _IToken[];
        constructor(tokenName: "comment" | "field" | "value", alphabet: string, startTerm: string, endTerm: string);
        private _isSubline;
        private _getToken;
        processTransitionFunction(pos: number): number;
    }
    export class CriteriaOperatorStateMachine {
        private stringCriteria;
        static parse(stringCriteria: string, saveOriginalStringLength?: boolean): DevExpress.Analytics.Criteria.CriteriaOperator;
        private machineStates;
        private _inputStringCriteria;
        constructor(stringCriteria: string);
        _tokenize(): _IToken[];
        _replaceTokenToAnotherToken(tokens: _IToken[], newTokenChar: string, tokenName: string): string;
        replaceCommentsToChar(char?: string): CriteriaOperatorStateMachine;
        getCriteria(): DevExpress.Analytics.Criteria.CriteriaOperator;
    }
}
declare module DevExpress.Analytics.Widgets.TreeList {
    export const LoadChildItemsForCollapsedNodes: DevExpress.Analytics.Internal.IGlobalSubscribableValue<boolean>;
}
declare module DevExpress.Analytics.Elements.Metadata {
    import ISerializationInfo = DevExpress.Analytics.Utils.ISerializationInfo;
    export const left: DevExpress.Analytics.Utils.ISerializationInfo, right: DevExpress.Analytics.Utils.ISerializationInfo, top: DevExpress.Analytics.Utils.ISerializationInfo, bottom: DevExpress.Analytics.Utils.ISerializationInfo, all: DevExpress.Analytics.Utils.ISerializationInfo;
    export const paddingSerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfo[];
}
declare module DevExpress.Analytics.Tools {
    export const ActionId: {
        Cut: string;
        Copy: string;
        Paste: string;
        Delete: string;
        Undo: string;
        Redo: string;
        ZoomOut: string;
        ZoomSelector: string;
        ZoomIn: string;
    };
}
declare module DevExpress.Analytics.Utils.Native {
    import BaseRenderingModel = DevExpress.Analytics.Serializer.Native.BaseRenderingModel;
    import IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel;
    import PropertyChangedEventArgs = DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs;
    import getParentContainer = DevExpress.Analytics.Internal.getParentContainer;
    import ShowingEvent = DevExpress.ui.dxPopup.ShowingEvent;
    export interface IPopoverViewModel extends IViewModel {
        data: string;
        target: HTMLElement;
        visible: boolean;
        announcement: string;
        onHiding: () => void;
        onShowing: (event: DevExpress.ui.dxPopup.ShowingEvent) => void;
        onShown: () => void;
        getPopupContainer: typeof DevExpress.Analytics.Internal.getParentContainer;
    }
    export class Popover extends BaseRenderingModel<IPopoverViewModel> {
        private _announcementTimeout;
        private _content;
        private _clearAnnouncement;
        private _syncAccessibility;
        private _announce;
        toggle(description: string, target: HTMLElement): void;
        onShowing(event: DevExpress.ui.dxPopup.ShowingEvent): void;
        onShown(): void;
        dispose(): void;
        createViewModel(): IPopoverViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<Popover>): void;
        onHiding(): void;
        visible: boolean;
        target: HTMLElement;
        data: string;
        announcement: string;
        getPopupContainer: typeof DevExpress.Analytics.Internal.getParentContainer;
    }
}
declare module DevExpress.Analytics {
    export const version = "%VERSION%";
}
declare module DevExpress.QueryBuilder.Utils {
    import ControlsFactory = DevExpress.Analytics.Utils.ControlsFactory;
    import ISerializableModel = DevExpress.Analytics.Utils.ISerializableModel;
    import DataSourceParameter = DevExpress.Analytics.Data.DataSourceParameter;
    import FederatedQueryExpression = DevExpress.Analytics.Data.FederatedQueryExpression;
    import FederationSource = DevExpress.Analytics.Data.FederationSource;
    import SqlDataSource = DevExpress.Analytics.Data.SqlDataSource;
    import IAjaxSettings = DevExpress.Analytics.Internal.IAjaxSettings;
    import SqlDataConnection = DevExpress.Analytics.Data.SqlDataConnection;
    import DBTable = DevExpress.Analytics.Data.DBTable;
    import JsonDataSource = DevExpress.Analytics.Data.JsonDataSource;
    import IParameter = DevExpress.Analytics.Wizard.Internal.IParameter;
    import FederationDataSource = DevExpress.Analytics.Data.FederationDataSource;
    import DxPromise = DevExpress.Analytics.Internal.DxPromise;
    import MongoDBDataSource = DevExpress.Analytics.Data.MongoDBDataSource;
    import MongoDBQuery = DevExpress.Analytics.Data.MongoDBQuery;
    import MongoDBDataConnection = DevExpress.Analytics.Data.MongoDBDataConnection;
    export const controlsFactory: DevExpress.Analytics.Utils.ControlsFactory<string>;
    export const ActionId: {
        Save: string;
        DataPreview: string;
        SelectStatementPreview: string;
    };
    export const HandlerUri: DevExpress.Analytics.Internal.IGlobalSubscribableValue<string>;
    export const SqlQueryType: {
        customSqlQuery: string;
        tableQuery: string;
        storedProcQuery: string;
    };
    export const JsonSourceType: {
        fileJsonSource: string;
        customJsonSource: string;
        uriJsonSource: string;
    };
    export enum FederationQueryType {
        SelectNode = 0,
        UnionNode = 1,
        SourceNode = 2,
        TransformationNode = 3
    }
    export interface INamedQueryViewModel extends ISerializableModel {
        generateName: () => string;
    }
    export interface IFederationQuery extends INamedQueryViewModel {
        queryType: string;
        alias?: string;
        expressions?: DevExpress.Analytics.Data.FederatedQueryExpression[];
        sources?: DevExpress.Analytics.Data.FederationSource[];
    }
    export interface ISqlQueryViewModel extends INamedQueryViewModel {
        name: string;
        parameters: DevExpress.Analytics.Data.DataSourceParameter[];
        type: string;
        parent: DevExpress.Analytics.Data.SqlDataSource;
    }
    export interface ISelectStatementResponse {
        sqlSelectStatement: string;
        errorMessage: string;
    }
    export interface IUriJsonSourceValidationResult {
        isUriValid: boolean;
        faultMessage?: string;
    }
    export interface IRebuildSchemaResponse {
        resultSchemaJSON: string;
        connectionParameters?: string;
    }
    export interface IMongoDBDataBaseDescription {
        databaseName: string;
        collections: string[];
    }
    export interface IMongoDBCollectionsRespose {
        mongoDBCollections: IMongoDBDataBaseDescription[];
    }
    export class RequestWrapper {
        sendRequest<T = any>(action: string, arg: any): DevExpress.Analytics.Internal.DxPromise<T>;
        _sendRequest<T = any>(settings: DevExpress.Analytics.Internal.IAjaxSettings): DevExpress.Analytics.Internal.DxPromise<T>;
        getDbSchema({ connection, tables, getViews, getTables }: {
            connection: DevExpress.Analytics.Data.SqlDataConnection;
            tables?: DevExpress.Analytics.Data.DBTable[];
            getViews?: boolean;
            getTables?: boolean;
        }): DevExpress.Analytics.Internal.DxPromise<{
            dbSchemaJSON: string;
        }>;
        getDbStoredProcedures(connection: DevExpress.Analytics.Data.SqlDataConnection): DevExpress.Analytics.Internal.DxPromise<{
            dbSchemaJSON: string;
        }>;
        getSelectStatement(connection: DevExpress.Analytics.Data.SqlDataConnection, queryJSON: string): DevExpress.Analytics.Internal.DxPromise<ISelectStatementResponse>;
        getDataPreview(connection: DevExpress.Analytics.Data.SqlDataConnection, queryJSON: string): DevExpress.Analytics.Internal.DxPromise<{
            dataPreviewJSON: string;
        }>;
        rebuildResultSchema(dataSource: DevExpress.Analytics.Data.SqlDataSource, queryName?: string, relationsEditing?: boolean, parameters?: DevExpress.Analytics.Wizard.Internal.IParameter[], dataSerializationExtension?: string): DevExpress.Analytics.Internal.DxPromise<IRebuildSchemaResponse>;
        getFederationResultSchema(dataSource: DevExpress.Analytics.Data.FederationDataSource): DevExpress.Analytics.Internal.DxPromise<{
            resultSchemaJSON: string;
        }>;
        validateJsonUri(jsonDataSource: DevExpress.Analytics.Data.JsonDataSource): DevExpress.Analytics.Internal.DxPromise<IUriJsonSourceValidationResult>;
        saveJsonSource(connectionName: string, jsonDataSource: DevExpress.Analytics.Data.JsonDataSource): DevExpress.Analytics.Internal.DxPromise<string>;
        getJsonSchema(jsonDataSource: DevExpress.Analytics.Data.JsonDataSource, parameters: DevExpress.Analytics.Wizard.Internal.IParameter[]): DevExpress.Analytics.Internal.DxPromise<{
            jsonSchemaJSON: string;
        }>;
        getMongoDBQuerySchema(mongoDBDataSource: DevExpress.Analytics.Data.MongoDBDataSource, query: DevExpress.Analytics.Data.MongoDBQuery): DevExpress.Analytics.Internal.DxPromise<{
            collectionSchemaJson: string;
        }>;
        getMongoDBCollections(connection: DevExpress.Analytics.Data.MongoDBDataConnection): DevExpress.Analytics.Internal.DxPromise<IMongoDBCollectionsRespose>;
        getObjectTypeDescriptions(context: string): DevExpress.Analytics.Internal.DxPromise<{
            objectDataSourceInfoJson: string;
        }>;
    }
}
declare module DevExpress.QueryBuilder.Elements {
    import ElementModel = DevExpress.Analytics.Elements.ElementModel;
    import IModelSerializer = DevExpress.Analytics.Utils.IModelSerializer;
    import Size = DevExpress.Analytics.Elements.Size;
    import Point = DevExpress.Analytics.Elements.Point;
    import ControlsFactory = DevExpress.Analytics.Utils.ControlsFactory;
    import RoutedConnectorModel = DevExpress.Analytics.Diagram.RoutedConnectorModel;
    import ISerializationInfoArray = DevExpress.Analytics.Utils.ISerializationInfoArray;
    import IElementModel = DevExpress.Analytics.Elements.IElementModel;
    import BaseModel = DevExpress.Analytics.Serializer.Native.BaseModel;
    import SurfaceElementBase = DevExpress.Analytics.Elements.SurfaceElementBase;
    import ISurfaceContext = DevExpress.Analytics.Elements.ISurfaceContext;
    import IUnitProperties = DevExpress.Analytics.Internal.IUnitProperties;
    import ISurfaceElementViewModel = DevExpress.Analytics.Elements.ISurfaceElementViewModel;
    import CodeResolver = DevExpress.Analytics.Internal.CodeResolver;
    import IResizableOptions = DevExpress.Analytics.Internal.IResizableOptions;
    import IResizeHandler = DevExpress.Analytics.Internal.IResizeHandler;
    import RoutedConnectorSurface = DevExpress.Analytics.Diagram.RoutedConnectorSurface;
    import IRoutedConnectorSurfaceViewModel = DevExpress.Analytics.Diagram.IRoutedConnectorSurfaceViewModel;
    import IModel = DevExpress.Analytics.Serializer.Native.IModel;
    import SubscribableProperty = DevExpress.Analytics.Serializer.Native.SubscribableProperty;
    import SurfaceZoom = DevExpress.Analytics.Elements.SurfaceZoom;
    import ISelectionTarget = DevExpress.Analytics.Internal.ISelectionTarget;
    import IValueAccessor = DevExpress.Analytics.Serializer.Native.IValueAccessor;
    import IMargins = DevExpress.Analytics.Elements.IMargins;
    import MeasureUnit = DevExpress.Analytics.Internal.MeasureUnit;
    import DataSourceParameter = DevExpress.Analytics.Data.DataSourceParameter;
    import IEditorInfo = DevExpress.Analytics.Utils.IEditorInfo;
    import Margins = DevExpress.Analytics.Elements.Margins;
    import DerivedSource = DevExpress.Analytics.Serializer.Native.DerivedSource;
    import IDBSchemaProvider = DevExpress.Analytics.Data.IDBSchemaProvider;
    import QBFilterStringOptions = DevExpress.QueryBuilder.Widgets.Internal.QBFilterStringOptions;
    import IPoint = DevExpress.Analytics.Elements.IPoint;
    import DBColumn = DevExpress.Analytics.Data.DBColumn;
    import DBTable = DevExpress.Analytics.Data.DBTable;
    import DBColumnType = DevExpress.Analytics.Data.DBColumnType;
    import IConnectingPoint = DevExpress.Analytics.Diagram.IConnectingPoint;
    export class QueryElementBaseModel extends ElementModel {
        getControlFactory(): DevExpress.Analytics.Utils.ControlsFactory;
        constructor(control: any, parent: DevExpress.Analytics.Elements.ElementModel, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        name: string;
        size: DevExpress.Analytics.Elements.Size;
        location: DevExpress.Analytics.Elements.Point;
    }
    export class RelationColumnInfo extends RoutedConnectorModel {
        getControlFactory(): DevExpress.Analytics.Utils.ControlsFactory;
        constructor(control: any, relation: Join, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        parentColumn: ColumnModel;
        nestedColumn: ColumnModel;
        parentColumnName: string;
        nestedColumnName: string;
        operator: string;
        joinType: string;
        left: string;
        right: string;
    }
    export class Join extends QueryElementBaseModel {
        private _getConditionNumber;
        constructor(model: any, query: QueryModelBase, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        private _followTable;
        parentTableName: string;
        nestedTableName: string;
        parentTable: Table;
        nestedTable: Table;
        joinType: string;
        conditions: RelationColumnInfo[];
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        addChild(control: DevExpress.Analytics.Elements.IElementModel): void;
        removeChild(control: DevExpress.Analytics.Elements.ElementModel): void;
    }
    export class ColumnExpression extends BaseModel {
        private _criteria;
        private _dependedTables;
        _tableRef: Table;
        private _savedTableRef;
        private _savedTable;
        private _savedColumn;
        constructor(model: any, query: QueryModelBase, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        onPropertyChanged(): void;
        table: string;
        ownTable: string;
        column: string;
        expression: string;
        aggregate: string;
        alias: string;
        descending: boolean;
        itemType: string;
        actualName(): string;
        initialize(model: any, query: QueryModelBase, serializer?: DevExpress.Analytics.Utils.IModelSerializer): void;
        private attachTable;
        private detachTable;
        toTable(): void;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        isDepended(tableActualName: string): boolean;
    }
    export class QueryElementBaseSurface<M extends QueryElementBaseModel> extends SurfaceElementBase<M> {
        static _unitProperties: DevExpress.Analytics.Internal.IUnitProperties<QueryElementBaseModel>;
        constructor(control: M, context: DevExpress.Analytics.Elements.ISurfaceContext, unitProperties: DevExpress.Analytics.Internal.IUnitProperties<M>);
        template: string;
        selectiontemplate: string;
        contenttemplate: string;
    }
    export interface IColumnSurfaceViewModel extends ISurfaceElementViewModel {
        name: string;
        columnSelected: boolean;
        isAscending: boolean;
        isDescending: boolean;
        isGroupBy: boolean;
        isAggregate: boolean;
        columnCss: Record<string, boolean>;
        template: string;
        toggleSelected: () => void;
    }
    export class ColumnSurface extends SurfaceElementBase<ColumnModel> {
        createViewModel(): IColumnSurfaceViewModel;
        constructor(control: ColumnModel, context: DevExpress.Analytics.Elements.ISurfaceContext);
        private _querySurface;
        private _readColumnCss;
        template: string;
        name: string;
        columnSelected: boolean;
        isAscending: boolean;
        isDescending: boolean;
        isGroupBy: boolean;
        isAggregate: boolean;
        columnCss: Record<string, boolean>;
        toggleSelected: () => void;
    }
    export class AllColumnsModel extends QueryElementBaseModel {
        static DisplayName: () => string;
        constructor(parent: Table, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        selected: boolean;
        name: string;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
    }
    export interface IAllColumnsSurfaceViewModel extends ISurfaceElementViewModel {
        name: string;
        columnSelected: boolean;
        columnCss: Record<string, boolean>;
        template: string;
        toggleSelected: () => void;
    }
    export class AllColumnsSurface extends SurfaceElementBase<AllColumnsModel> {
        createViewModel(): IAllColumnsSurfaceViewModel;
        constructor(control: AllColumnsModel, context: DevExpress.Analytics.Elements.ISurfaceContext);
        template: string;
        columnSelected: boolean;
        columnCss: Record<string, boolean>;
        toggleSelected: () => void;
    }
    export interface ITableSurfaceViewModel extends ISurfaceElementViewModel {
        name: string;
        sourceName: string;
        allColumnsSelected: boolean;
        isInitialized: boolean;
        columns: IColumnSurfaceViewModel[];
        asterisk: IAllColumnsSurfaceViewModel;
        template: string;
        contenttemplate: string;
        titletemplate: string;
        toggleSelected: () => void;
        resizable: (resizeHandler: DevExpress.Analytics.Internal.IResizeHandler, element: HTMLElement) => DevExpress.Analytics.Internal.IResizableOptions;
    }
    export class TableSurface extends QueryElementBaseSurface<Table> {
        createViewModel(): ITableSurfaceViewModel;
        constructor(control: Table, context: DevExpress.Analytics.Elements.ISurfaceContext);
        showSourceName: boolean;
        columnsAsyncResolver: DevExpress.Analytics.Internal.CodeResolver;
        asterisk: AllColumnsSurface;
        columns: ColumnSurface[];
        name: string;
        get sourceName(): string;
        allColumnsSelected: boolean;
        isInitialized: boolean;
        contenttemplate: string;
        titletemplate: string;
        template: string;
        toggleSelected: () => void;
        resizable(resizeHandler: DevExpress.Analytics.Internal.IResizeHandler, element: HTMLElement): DevExpress.Analytics.Internal.IResizableOptions;
    }
    export class JoinConditionSurface extends RoutedConnectorSurface {
        constructor(control: RelationColumnInfo, context: DevExpress.Analytics.Elements.ISurfaceContext);
        protected readContainer(): QuerySurface;
    }
    export interface IRelationSurfaceViewModel extends ISurfaceElementViewModel {
        conditions: DevExpress.Analytics.Diagram.IRoutedConnectorSurfaceViewModel[];
    }
    export class RelationSurface extends SurfaceElementBase<Join> {
        createViewModel(): IRelationSurfaceViewModel;
        constructor(control: Join, context: DevExpress.Analytics.Elements.ISurfaceContext);
        conditions: JoinConditionSurface[];
        _getChildrenHolderName(): string;
    }
    export interface IColumnDragSource extends IModel {
        getDragColumn(): ColumnModel;
        dragColumn: ColumnModel;
        dragDropConnector: DevExpress.Analytics.Diagram.RoutedConnectorSurface;
    }
    export interface IQuerySurfaceViewModel extends ISurfaceElementViewModel {
        pageWidth: number;
        pageHeight: number;
        placeholder: string;
        tables: ITableSurfaceViewModel[];
        relations: IRelationSurfaceViewModel[];
        dragConnector: DevExpress.Analytics.Diagram.IRoutedConnectorSurfaceViewModel;
    }
    export class QuerySurface extends SurfaceElementBase<QueryModelBase> implements ISelectionTarget, ISurfaceContext {
        createViewModel(): IQuerySurfaceViewModel;
        static _unitProperties: DevExpress.Analytics.Internal.IUnitProperties<QueryModel>;
        private _readJoinedColumns;
        constructor(query: QueryModelBase, zoom?: DevExpress.Analytics.Elements.SurfaceZoom);
        measureUnit: DevExpress.Analytics.Internal.MeasureUnit;
        dpi: number;
        zoom: number;
        zoomAccessor: DevExpress.Analytics.Serializer.Native.IValueAccessor<number>;
        placeholder: () => string;
        columnDragHandler: IColumnDragSource;
        dragConnector: DevExpress.Analytics.Diagram.IRoutedConnectorSurfaceViewModel;
        tables: TableSurface[];
        relations: RelationSurface[];
        allowMultiselect: boolean;
        checkParent(surfaceParent: DevExpress.Analytics.Internal.ISelectionTarget): boolean;
        pageWidth: number;
        pageHeight: number;
        snapGridSize: number;
        templateName: string;
        protected getChildrenCollectionSource(): DevExpress.Analytics.Serializer.Native.SubscribableProperty;
        margins: DevExpress.Analytics.Elements.IMargins;
        rtl: boolean;
        joinedColumns: ColumnModel[];
        isJoined(column: ColumnSurface): boolean;
    }
    export class ParameterModel extends DataSourceParameter {
        getEditorType(type: any): DevExpress.Analytics.Utils.IEditorInfo;
    }
    export class QueryModelBase extends QueryElementBaseModel {
        private static pageMargin;
        protected topOffset: number;
        protected _initializeTable(table: Table): void;
        private _addColumnsToTable;
        constructor(querySource: any, dbSchemaProvider?: DevExpress.Analytics.Data.IDBSchemaProvider, parametersMode?: string, beforeSaveCallback?: (data: any) => void, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        tables: Table[];
        columns: ColumnExpression[];
        isValid: boolean;
        editableName: string;
        pageWidth: number;
        pageHeight: number;
        margins: DevExpress.Analytics.Elements.Margins;
        dbSchemaProvider: DevExpress.Analytics.Data.IDBSchemaProvider;
        allColumnsInTablesSelected: boolean;
        relations: Join[];
        sorting: ColumnExpression[];
        grouping: ColumnExpression[];
        dispose(): void;
        addChild(control: DevExpress.Analytics.Elements.ElementModel): void;
        removeChild(control: DevExpress.Analytics.Elements.ElementModel): void;
        validateRelations(): boolean;
        private _validate;
        private _validateTable;
        createChild(info: any, tableViewModel?: Table, path?: string[]): DevExpress.Analytics.Elements.ElementModel;
        init(): void;
        getTable(name: string): Table;
        canSave(showMessage?: boolean): boolean;
        save(): any;
        serialize(includeRootTag?: boolean): any;
        onSave: (data?: any) => void;
        private _findTableInAncestors;
        private _findHead;
        private _isHead;
        private _findAncestorsRelations;
        private _reverseRelations;
        aggregatedColumnsCount: number;
        _pageWidth: number;
        defaultPageHeight: number;
        defaultPageWidth: number;
        getAllColumns(): ColumnModel[];
        cerateJoinCondition(parentColumn: ColumnModel, nestedColumn: ColumnModel): RelationColumnInfo;
        tryToCreateRelationsByFK(sourceTable: Table): void;
    }
    export class QueryModel extends QueryModelBase {
        private static emptyModel;
        constructor(querySource: any, dbSchemaProvider?: DevExpress.Analytics.Data.IDBSchemaProvider, parametersMode?: string, beforeSaveCallback?: (data: any) => void, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        isPropertyDisabled(name: string): boolean;
        getDisabledPropertyDependencies(name: string): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        filterString: DevExpress.QueryBuilder.Widgets.Internal.QBFilterStringOptions;
        _filterString: string;
        groupFilterString: DevExpress.QueryBuilder.Widgets.Internal.QBFilterStringOptions;
        _groupFilterString: string;
        top: number;
        skip: number;
        filter: string;
        parameters: ParameterModel[];
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        createChild(info: any): DevExpress.Analytics.Elements.ElementModel;
        tryToCreateRelationsByFK(sourceTable: Table): void;
        controlType: string;
    }
    export class Table extends QueryElementBaseModel {
        protected serializer?: DevExpress.Analytics.Utils.IModelSerializer;
        static COLUMNS_OFFSET: number;
        static COLUMN_HEIGHT: number;
        static COLUMN_MARGIN: number;
        static TABLE_MIN_WIDTH: number;
        static TABLE_DEFAULT_HEIGHT: number;
        _columns: ColumnModel[];
        _initialized: boolean;
        tableOffset: number;
        constructor(model: any, parent: QueryModelBase, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        size: DevExpress.Analytics.Elements.Size;
        location: DevExpress.Analytics.Elements.Point;
        name: string;
        alias: string;
        actualName: string;
        isReady: boolean;
        columns(): ColumnModel[];
        asterisk: AllColumnsModel;
        allColumnsSelected(): boolean;
        toggleSelectedColumns(): void;
        isInitialized: boolean;
        getColumnConnectionPoints(column: ColumnModel): {
            left: DevExpress.Analytics.Elements.IPoint;
            right: DevExpress.Analytics.Elements.IPoint;
        };
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        getInvalidColumns(): ColumnModel[];
        getColumn(name: string): ColumnModel;
        _initColumns(columns: DevExpress.Analytics.Data.DBColumn[], update?: boolean): void;
        createChildColumn(item: DevExpress.Analytics.Data.DBColumn): ColumnModel;
        createColumns(dbTable: DevExpress.Analytics.Data.DBTable): void;
        itemType: string;
    }
    export class ColumnModel extends QueryElementBaseModel {
        private _isAliasAutoGenerated;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        constructor(model: any, dbColumn: DevExpress.Analytics.Data.DBColumn, parent: Table, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        isPropertyDisabled(name: string): boolean;
        getDisabledPropertyDependencies(name: string): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        isNotAvailable: boolean;
        name: string;
        alias: string;
        selected: boolean;
        actualName: string;
        displayType: string;
        _type: DevExpress.Analytics.Data.DBColumnType;
        _size: string;
        dataType: string;
        rightConnectionPoint: DevExpress.Analytics.Diagram.IConnectingPoint;
        leftConnectionPoint: DevExpress.Analytics.Diagram.IConnectingPoint;
        sortingType: string;
        sortOrder: number;
        groupBy: boolean;
        aggregate: string;
        toggleSelected: (val: boolean, lazy?: boolean) => void;
        get specifics(): DevExpress.Analytics.Internal.SpecificTypes;
    }
}
declare module DevExpress.QueryBuilder.Widgets.Internal {
    import EditorTemplates = DevExpress.Analytics.Widgets.EditorTemplates;
    import Table = DevExpress.QueryBuilder.Elements.Table;
    import ColumnModel = DevExpress.QueryBuilder.Elements.ColumnModel;
    import IItemsProvider = DevExpress.Analytics.Utils.IItemsProvider;
    import IDataMemberInfo = DevExpress.Analytics.Utils.IDataMemberInfo;
    import QueryModel = DevExpress.QueryBuilder.Elements.QueryModel;
    import DxPromise = DevExpress.Analytics.Internal.DxPromise;
    import ChangeSignal = DevExpress.Analytics.Serializer.Native.ChangeSignal;
    import IValueAccessor = DevExpress.Analytics.Serializer.Native.IValueAccessor;
    import FilterEditorSerializer = DevExpress.Analytics.Widgets.Internal.FilterEditorSerializer;
    import ColumnExpression = DevExpress.QueryBuilder.Elements.ColumnExpression;
    import OperandProperty = DevExpress.Analytics.Criteria.OperandProperty;
    import CriteriaOperator = DevExpress.Analytics.Criteria.CriteriaOperator;
    import ExpressionStringEditor = DevExpress.Analytics.Widgets.ExpressionStringEditor;
    import QueryBuilderRootModel = DevExpress.QueryBuilder.Internal.QueryBuilderRootModel;
    import IOperandParameterSurfaceViewModel = DevExpress.Analytics.Widgets.Filtering.IOperandParameterSurfaceViewModel;
    import OperandParameterSurface = DevExpress.Analytics.Widgets.Filtering.OperandParameterSurface;
    import OperandParameter = DevExpress.Analytics.Criteria.OperandParameter;
    import IFilterEditorTreeListOptions = DevExpress.Analytics.Widgets.IFilterEditorTreeListOptions;
    import MaybeAccessor = DevExpress.Analytics.Serializer.Native.MaybeAccessor;
    import PropertyChangedEventArgs = DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs;
    import OperandPropertySurface = DevExpress.Analytics.Widgets.Filtering.OperandPropertySurface;
    import FilterEditorHelper = DevExpress.Analytics.Widgets.FilterEditorHelper;
    import DataSourceParameter = DevExpress.Analytics.Data.DataSourceParameter;
    import FilterStringOptions = DevExpress.Analytics.Widgets.FilterStringOptions;
    import ParameterModel = DevExpress.QueryBuilder.Elements.ParameterModel;
    import BaseRenderingModel = DevExpress.Analytics.Serializer.Native.BaseRenderingModel;
    import IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel;
    import Disposable = DevExpress.Analytics.Utils.Disposable;
    import FederationDataSource = DevExpress.Analytics.Data.FederationDataSource;
    import FederationQueryType = DevExpress.QueryBuilder.Utils.FederationQueryType;
    import IFederationQuery = DevExpress.QueryBuilder.Utils.IFederationQuery;
    import IFederationQueryBuilderCallbacks = DevExpress.Analytics.Wizard.Internal.IFederationQueryBuilderCallbacks;
    import INotifiableValueAccessor = DevExpress.Analytics.Serializer.Native.INotifiableValueAccessor;
    import IPopupEditorViewModel = DevExpress.Analytics.Widgets.Internal.IPopupEditorViewModel;
    import PopupEditorModelBase = DevExpress.Analytics.Widgets.Internal.PopupEditorModelBase;
    import DerivedSource = DevExpress.Analytics.Serializer.Native.DerivedSource;
    import PopupService = DevExpress.Analytics.Internal.PopupService;
    import ResultSet = DevExpress.Analytics.Data.ResultSet;
    import IMasterDetailKeyColumn = DevExpress.Analytics.Data.IMasterDetailKeyColumn;
    import MasterDetailRelation = DevExpress.Analytics.Data.MasterDetailRelation;
    import IPopupServiceViewModel = DevExpress.Analytics.Internal.IPopupServiceViewModel;
    type QueryBuilderEditors = "bool" | "combobox" | "comboboxUndo" | "text" | "filterEditor" | "filterGroupEditor" | "numeric";
    export const editorTemplates: DevExpress.Analytics.Widgets.EditorTemplates<QueryBuilderEditors>;
    export {};
    export function isAggregatedExpression(object: {
        aggregate: string;
    }): boolean;
    export interface IQueryBuilderObjectProviderFilter {
        filterTables(tables: DevExpress.QueryBuilder.Elements.Table[]): DevExpress.QueryBuilder.Elements.Table[];
        filterColumns(columns: DevExpress.QueryBuilder.Elements.ColumnModel[]): DevExpress.QueryBuilder.Elements.ColumnModel[];
        getColumnName(column: DevExpress.QueryBuilder.Elements.ColumnModel): string;
        getSpecifics(column: DevExpress.QueryBuilder.Elements.ColumnModel): string;
        getDataType(column: DevExpress.QueryBuilder.Elements.ColumnModel): string;
    }
    export class QueryBuilderObjectsProvider implements IItemsProvider {
        itemsChanged: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        constructor(query: DevExpress.Analytics.Serializer.Native.IValueAccessor<QueryModel>, objectFilter: IQueryBuilderObjectProviderFilter);
        hasParameter: (name: string) => boolean;
        createParameter: (name: any, dataType: any) => void;
        getItems: (IPathRequest: any) => DevExpress.Analytics.Internal.DxPromise<IDataMemberInfo[]>;
        getColumnInfo: (propertyName: string) => DevExpress.Analytics.Utils.IDataMemberInfo;
        private static _createTableInfo;
        private static _createColumnInfo;
        static whereClauseObjectsFilter: IQueryBuilderObjectProviderFilter;
        static groupByObjectsFilter: IQueryBuilderObjectProviderFilter;
    }
    export {};
    export function createDefaultSQLAceOptions(readOnly?: boolean): {
        showLineNumbers: boolean;
        showPrintMargin: boolean;
        enableBasicAutocompletion: boolean;
        enableLiveAutocompletion: boolean;
        readOnly: boolean;
        highlightSelectedWord: boolean;
        showGutter: boolean;
        highlightActiveLine: boolean;
    };
    export function createDefaultSQLAdditionalOptions(value: any): {
        onChange: (session: any) => void;
        onValueChange: (editor: any) => void;
        changeTimeout: number;
        overrideEditorFocus: boolean;
        setUseWrapMode: boolean;
    };
    export function createDefaultSQLLanguageHelper(): {
        getLanguageMode: () => string;
        createCompleters: () => any[];
    };
    export class GroupFilterEditorSerializer extends FilterEditorSerializer {
        private _columns;
        private _columnDisplayName;
        private _findAggregatedColumn;
        private _aggregatePropertyName;
        constructor(_columns: () => DevExpress.QueryBuilder.Elements.ColumnExpression[]);
        serializeOperandProperty(operand: DevExpress.Analytics.Criteria.OperandProperty): string;
        deserialize(stringCriteria: string): DevExpress.Analytics.Criteria.CriteriaOperator;
    }
    export class ParameterExpressionEditor extends ExpressionStringEditor {
        protected getFieldListProviderSource(): DevExpress.Analytics.Serializer.Native.IValueAccessor<IItemsProvider>;
        rootContext: DevExpress.QueryBuilder.Internal.QueryBuilderRootModel;
    }
    export interface IOperandParameterQBSurfaceViewModel extends IOperandParameterSurfaceViewModel {
        _parameterName: string;
        onParameterNameChanged: (e: {
            value: string;
        }) => void;
        isEditable: boolean;
        setEditable: (value: boolean) => void;
        isDefaultTextDisplayed: () => boolean;
        defaultDisplay: () => string;
        createParameter: () => void;
        canCreateParameters: boolean;
    }
    export class OperandParameterQBSurface extends OperandParameterSurface {
        static defaultDisplay: () => string;
        private get _parameterType();
        constructor(operator: DevExpress.Analytics.Criteria.OperandParameter, parent: any, fieldListProvider?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, path?: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>);
        private get _displayedParameterName();
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<OperandParameterQBSurface>): void;
        createViewModel(): IOperandParameterQBSurfaceViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<OperandParameterQBSurface>): void;
        _createParameter(name: string, dataType: string): void;
        createParameter: () => void;
        fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<QueryBuilderObjectsProvider>;
        _parameterName: string;
        isEditable: boolean;
        fieldsOptions: DevExpress.Analytics.Widgets.IFilterEditorTreeListOptions;
        helper: QBFilterEditorHelper;
        canCreateParameters: boolean;
        isDefaultTextDisplayed(): boolean;
        defaultDisplay: () => string;
    }
    export class OperandPropertyQBSurface extends OperandPropertySurface {
        _updateSpecifics(): void;
        constructor(operator: DevExpress.Analytics.Criteria.OperandProperty, parent: any, fieldListProvider?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<QueryBuilderObjectsProvider>, path?: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>);
        fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<QueryBuilderObjectsProvider>;
        static updateSpecifics(propertySurface: {
            fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<{
                getColumnInfo: (path: string) => IDataMemberInfo;
            }>;
            propertyName: string;
            specifics: string;
            dataType: string;
            fieldsOptions?: DevExpress.Analytics.Widgets.IFilterEditorTreeListOptions;
        }): void;
    }
    export class QBFilterEditorHelper extends FilterEditorHelper {
        constructor(parametersMode: string);
        newParameters: DevExpress.Analytics.Data.DataSourceParameter[];
    }
    export let QBFilterEditorHelperDefault: typeof QBFilterEditorHelper;
    export function _setQBFilterEditorHelperDefault(helperType: any): void;
    export class QBFilterStringOptions extends FilterStringOptions {
        constructor(filterString: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>, dataMember?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<string>, disabled?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<boolean>, title?: {
            text: string;
            localizationId?: string;
        });
        initializeFilterStringHelper(parameters: DevExpress.QueryBuilder.Elements.ParameterModel[], parametersMode: string, serializer?: DevExpress.Analytics.Widgets.Internal.FilterEditorSerializer): void;
        helper: QBFilterEditorHelper;
    }
    export interface IRightPanelSwitcherViewModel extends IViewModel {
        visible: boolean;
        disabled: boolean;
        title: string;
        toogle: () => void;
    }
    export class RightPanelSwitcher extends BaseRenderingModel<IRightPanelSwitcherViewModel> {
        private collapsed;
        private editableObj;
        private getDisplayName;
        deferredUpdateViewModel(): boolean;
        constructor(collapsed: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>, editableObj: DevExpress.Analytics.Serializer.Native.IValueAccessor<any>, visibleCondition: (model: any) => boolean, getDisplayName: (editableObj: unknown) => string);
        visible: boolean;
        disabled: boolean;
        title: string;
        toogle(): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<RightPanelSwitcher>): void;
        createViewModel(): IRightPanelSwitcherViewModel;
    }
    export interface IFederatedQueriesCallbacks {
        afterAddQuery?: (query: DevExpress.QueryBuilder.Utils.IFederationQuery) => void;
        onSave?: () => void;
        onClose?: () => void;
    }
    export class FederatedQueriesHelper extends Disposable {
        private _dataSource;
        private queries;
        private _getQuery;
        private _showSelectQbCallBack;
        private _showUnionQbCallBack;
        private _showTransformQbCallBack;
        private _setQuery;
        private _popupSelectQueryBuilder;
        private _popupUnionQueryBuilder;
        private _popupTransformQueryBuilder;
        private _afterAddQuery;
        constructor(_dataSource: DevExpress.Analytics.Data.FederationDataSource, queries: DevExpress.Analytics.Serializer.Native.INotifiableValueAccessor<IFederationQuery[]>, callbacks: IFederatedQueriesCallbacks, rtl?: boolean);
        editQuery(type: DevExpress.QueryBuilder.Utils.FederationQueryType, name: string): void;
        dispose(): void;
        template: string;
        callBacks: DevExpress.Analytics.Wizard.Internal.IFederationQueryBuilderCallbacks;
        popupItems: {
            template: string;
            model: any;
        }[];
    }
    interface IQueryRow {
        id: string;
        name: string;
        type: DevExpress.QueryBuilder.Utils.FederationQueryType;
    }
    export interface IManageFederatedQueriesEditorViewModel extends IPopupEditorViewModel {
        title: string;
        className: string;
        rtl: boolean;
        queriesGrid: unknown;
        queriesPopupHelper: FederatedQueriesHelper;
    }
    export class ManageFederatedQueriesEditor extends PopupEditorModelBase<IManageFederatedQueriesEditorViewModel> {
        private _dataSource;
        private _callBack;
        rtl: boolean;
        private queriesGridWidget;
        private addQueryButton;
        saveStateSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        constructor(_dataSource: DevExpress.Analytics.Data.FederationDataSource, _callBack: () => void, rtl?: boolean);
        queriesGrid: any;
        queriesStoreData: IQueryRow[];
        protected getButtonItems(): unknown[];
        save(): void;
        canSave(): boolean;
        close(): void;
        dispose(): void;
        className: string;
        _queriesPopupHelper: FederatedQueriesHelper;
        get title(): string;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ManageFederatedQueriesEditor>): void;
        createViewModel(): IManageFederatedQueriesEditorViewModel;
    }
    export {};
    export const registerEditorTemplates: () => void;
    export interface IPopupAddon {
        data: unknown;
        templateName: string;
    }
    export interface IMasterDetailEditorPopupOptions {
        target?: unknown;
        popupItems: {
            name: string;
        }[];
        onSelect: (item: {
            name: string;
        }) => void;
        setSelected?: (value: boolean) => void;
    }
    export class MasterDetailEditorContext extends Disposable {
        private resultSet;
        readonly popupService: DevExpress.Analytics.Internal.PopupService;
        private releaseSelected;
        constructor(resultSet: DevExpress.Analytics.Data.ResultSet);
        getColumns(queryName: string): {
            name: string;
        }[];
        getDetailQueries(masterQueryName: string): {
            name: string;
        }[];
        createAddon(templateName: string, options: IMasterDetailEditorPopupOptions): IPopupAddon;
        private showPopup;
    }
    export interface IKeyColumnSurfaceViewModel extends IViewModel {
        queryName: string;
        title: string;
        column: string;
        selectColumnText: string;
        isSelected: boolean;
        setColumn: () => IPopupAddon;
    }
    export class KeyColumnSurface extends BaseRenderingModel<IKeyColumnSurfaceViewModel> {
        private columnAccessor;
        readonly queryName: string;
        private context;
        private isMaster;
        deferredUpdateViewModel(): boolean;
        constructor(columnAccessor: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>, queryName: string, context: MasterDetailEditorContext, isMaster?: boolean);
        column: string;
        isSelected: boolean;
        get title(): string;
        get selectColumnText(): string;
        setColumn(): IPopupAddon;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<KeyColumnSurface>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<KeyColumnSurface>): void;
        createViewModel(): IKeyColumnSurfaceViewModel;
    }
    export interface IKeyColumnPairViewModel {
        master: IKeyColumnSurfaceViewModel;
        detail: IKeyColumnSurfaceViewModel;
        remove: () => void;
    }
    export interface IMasterDetailRelationSurfaceViewModel extends IViewModel {
        relationName: string;
        setRelationName: (value: string) => void;
        isEditable: boolean;
        setIsEditable: (value: boolean) => void;
        keyColumns: IKeyColumnPairViewModel[];
        createKeyColumn: () => void;
        remove: () => void;
    }
    interface IKeyColumnPair {
        keyColumn: DevExpress.Analytics.Data.IMasterDetailKeyColumn;
        master: KeyColumnSurface;
        detail: KeyColumnSurface;
    }
    export class MasterDetailRelationSurface extends BaseRenderingModel<IMasterDetailRelationSurfaceViewModel> {
        private relation;
        private parent;
        private context;
        deferredUpdateViewModel(): boolean;
        private pairs;
        constructor(relation: DevExpress.Analytics.Data.MasterDetailRelation, parent: MasterQuerySurface, context: MasterDetailEditorContext);
        relationName: string;
        isEditable: boolean;
        keyColumns: IKeyColumnPair[];
        private disposePairs;
        private rebuildKeyColumns;
        private readKeyColumns;
        createKeyColumn(): void;
        remove(keyColumn: DevExpress.Analytics.Data.IMasterDetailKeyColumn): void;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<MasterDetailRelationSurface>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<MasterDetailRelationSurface>): void;
        createViewModel(): IMasterDetailRelationSurfaceViewModel;
    }
    export {};
    export interface IMasterQuerySurfaceViewModel extends IViewModel {
        queryName: string;
        relations: IMasterDetailRelationSurfaceViewModel[];
        createRelation: () => IPopupAddon;
    }
    export class MasterQuerySurface extends BaseRenderingModel<IMasterQuerySurfaceViewModel> {
        readonly queryName: string;
        private relationList;
        private context;
        deferredUpdateViewModel(): boolean;
        constructor(queryName: string, relationList: DevExpress.Analytics.Serializer.Native.IValueAccessor<MasterDetailRelation[]>, context: MasterDetailEditorContext);
        relations: MasterDetailRelationSurface[];
        add(relation: DevExpress.Analytics.Data.MasterDetailRelation): void;
        create(detailQueryItem: {
            name: string;
        }): void;
        remove(relationSurface: MasterDetailRelationSurface): void;
        createRelation(): IPopupAddon;
        private readRelations;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<MasterQuerySurface>): void;
        createViewModel(): IMasterQuerySurfaceViewModel;
    }
    export interface IMasterDetailEditorViewModel extends IPopupEditorViewModel {
        title: string;
        masterQueries: IMasterQuerySurfaceViewModel[];
        popupService: DevExpress.Analytics.Internal.IPopupServiceViewModel;
        closePopupService: () => void;
    }
    export class MasterDetailEditor extends PopupEditorModelBase<IMasterDetailEditorViewModel> {
        private relations;
        private saveCallBack;
        private context;
        constructor(relations: DevExpress.Analytics.Serializer.Native.IValueAccessor<MasterDetailRelation[]>, resultSet: DevExpress.Analytics.Data.ResultSet, saveCallBack: () => DevExpress.Analytics.Internal.DxPromise<{}>);
        masterQueries: MasterQuerySurface[];
        get popupService(): DevExpress.Analytics.Internal.IPopupServiceViewModel;
        get title(): string;
        save(): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<MasterDetailEditor>): void;
        createViewModel(): IMasterDetailEditorViewModel;
    }
}
declare module DevExpress.QueryBuilder.Metadata {
    import ISerializationInfo = DevExpress.Analytics.Utils.ISerializationInfo;
    import ISerializationInfoArray = DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const name: DevExpress.Analytics.Utils.ISerializationInfo;
    export const alias: DevExpress.Analytics.Utils.ISerializationInfo;
    export const text: DevExpress.Analytics.Utils.ISerializationInfo;
    export const selected: DevExpress.Analytics.Utils.ISerializationInfo;
    export const size: DevExpress.Analytics.Utils.ISerializationInfo;
    export const location: DevExpress.Analytics.Utils.ISerializationInfo;
    export const sizeLocation: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const unknownSerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
}
declare module DevExpress.QueryBuilder.Elements.Metadata {
    import ISerializationInfoArray = DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const AggregationType: {
        None: string;
        Count: string;
        Max: string;
        Min: string;
        Avg: string;
        Sum: string;
        CountDistinct: string;
        AvgDistinct: string;
        SumDistinct: string;
    };
    export const columnSerializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const relationSerializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const ColumnType: {
        RecordsCount: string;
        Column: string;
        Expression: string;
        AllColumns: string;
        AllColumnsQuery: string;
    };
    export const columnExpressionSerializationsInfo: ({
        propertyName: string;
        modelName: string;
        defaultVal?: undefined;
    } | {
        propertyName: string;
        modelName: string;
        defaultVal: string;
    } | {
        propertyName: string;
        modelName: string;
        defaultVal: boolean;
    })[];
    export const ParametersMode: {
        ReadWrite: string;
        Read: string;
        Disabled: string;
    };
    export const allColumnsSerializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const querySerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const tableSerializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const ConditionType: {
        Equal: string;
        NotEqual: string;
        Greater: string;
        GreaterOrEqual: string;
        Less: string;
        LessOrEqual: string;
    };
    export const joinConditionSerializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
}
declare module DevExpress.Analytics.Data {
    import DotnetTypes = DevExpress.Analytics.Internal.DotnetTypes;
    import SpecificTypes = DevExpress.Analytics.Internal.SpecificTypes;
    import ISerializationInfoArray = DevExpress.Analytics.Utils.ISerializationInfoArray;
    import IModelSerializer = DevExpress.Analytics.Utils.IModelSerializer;
    import BaseSerializableModel = DevExpress.Analytics.Elements.BaseSerializableModel;
    import DataConnectionBase = DevExpress.Analytics.Data.Metadata.DataConnectionBase;
    import IDisplayedValue = DevExpress.Analytics.Utils.IDisplayedValue;
    import ILocalizableValue = DevExpress.Analytics.Utils.ILocalizableValue;
    import ISerializableModel = DevExpress.Analytics.Utils.ISerializableModel;
    import ISerializationInfo = DevExpress.Analytics.Utils.ISerializationInfo;
    import IExpressionOptions = DevExpress.Analytics.Widgets.IExpressionOptions;
    import PropertyChangedEventArgs = DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs;
    import IValueAccessor = DevExpress.Analytics.Serializer.Native.IValueAccessor;
    import DerivedSource = DevExpress.Analytics.Serializer.Native.DerivedSource;
    import BaseModel = DevExpress.Analytics.Serializer.Native.BaseModel;
    import ISqlQueryViewModel = DevExpress.QueryBuilder.Utils.ISqlQueryViewModel;
    import IModel = DevExpress.Analytics.Serializer.Native.IModel;
    import RequestWrapper = DevExpress.QueryBuilder.Utils.RequestWrapper;
    import IPathRequest = DevExpress.Analytics.Utils.IPathRequest;
    import Disposable = DevExpress.Analytics.Utils.Disposable;
    import IFederationQuery = DevExpress.QueryBuilder.Utils.IFederationQuery;
    import QueryModelBase = DevExpress.QueryBuilder.Elements.QueryModelBase;
    import Join = DevExpress.QueryBuilder.Elements.Join;
    import FederationTable = DevExpress.QueryBuilder.Internal.FederationTable;
    import IDataSourceInfo = DevExpress.Analytics.Internal.IDataSourceInfo;
    import IItemsProvider = DevExpress.Analytics.Utils.IItemsProvider;
    import DxPromise = DevExpress.Analytics.Internal.DxPromise;
    import IMongoDBCollectionsRespose = DevExpress.QueryBuilder.Utils.IMongoDBCollectionsRespose;
    import IDataMemberInfo = DevExpress.Analytics.Utils.IDataMemberInfo;
    import IObjectDataSourceWizardState = DevExpress.Analytics.Wizard.IObjectDataSourceWizardState;
    import ExpressionOptions = DevExpress.Analytics.Widgets.Internal.ExpressionOptions;
    import IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel;
    import IParameter = DevExpress.Analytics.Wizard.Internal.IParameter;
    export enum DBColumnType {
        Unknown = 0,
        Boolean = 1,
        Byte = 2,
        SByte = 3,
        Char = 4,
        Decimal = 5,
        Double = 6,
        Single = 7,
        Int32 = 8,
        UInt32 = 9,
        Int16 = 10,
        UInt16 = 11,
        Int64 = 12,
        UInt64 = 13,
        String = 14,
        DateTime = 15,
        Guid = 16,
        TimeSpan = 17,
        ByteArray = 18,
        DateOnly = 19,
        TimeOnly = 20,
        DateTimeOffset = 21
    }
    export class DBColumn {
        name: string;
        type: DBColumnType;
        size: string;
        constructor(model: any);
        static GetType(dbColumnType: DBColumnType): DotnetTypes.SystemChar | DotnetTypes.SystemString | DotnetTypes.SystemGuid | DotnetTypes.SystemSByte | DotnetTypes.SystemDecimal | DotnetTypes.SystemInt64 | DotnetTypes.SystemInt32 | DotnetTypes.SystemInt16 | DotnetTypes.SystemSingle | DotnetTypes.SystemDouble | DotnetTypes.SystemByte | DotnetTypes.SystemUInt16 | DotnetTypes.SystemUInt32 | DotnetTypes.SystemUInt64 | DotnetTypes.SystemBoolean | DotnetTypes.SystemDateTime | DotnetTypes.SystemDateOnly | DotnetTypes.SystemTimeOnly | DotnetTypes.SystemDateTimeOffset | DotnetTypes.SystemTimeSpan | DotnetTypes.SystemObject | DotnetTypes.SystemBiteArray;
        static GetSpecific(type: string): DevExpress.Analytics.Internal.SpecificTypes;
    }
    export class DBForeignKey {
        name: string;
        primaryKeyTable: string;
        columns: string[];
        primaryKeyColumns: string[];
        constructor(model: any);
    }
    export class DBTable {
        name: string;
        columns: DBColumn[];
        isView: boolean;
        foreignKeys: DBForeignKey[];
        constructor(model: any);
    }
    export class DBStoredProcedure {
        name: string;
        arguments: DBStoredProcedureArgument[];
        constructor(model: any);
    }
    export enum DBStoredProcedureArgumentDirection {
        In = 0,
        Out = 1,
        InOut = 2
    }
    export class DBStoredProcedureArgument {
        name: string;
        type: DBColumnType;
        direction: DBStoredProcedureArgumentDirection;
        constructor(model: any);
    }
    export class DBSchema {
        tables: DBTable[];
        procedures: DBStoredProcedure[];
        constructor(model: any);
        assignTablesAndViews(tables: DBTable[], views: DBTable[]): void;
    }
    export class ConnectionOptions extends BaseSerializableModel {
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        closeConnection: boolean;
        commandTimeout: number;
    }
    export class SqlDataConnection extends DataConnectionBase {
        static from(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer): SqlDataConnection;
        static toJson(value: any, serializer: any, refs: any): any;
    }
    export class ResultTable extends BaseSerializableModel {
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        tableName: string;
        columns: {
            name: string;
            propertyType: string;
        }[];
    }
    export class ResultSet extends BaseSerializableModel {
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        static from(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer): ResultSet;
        static toJson(value: any, serializer: any, refs: any): {
            DataSet: any;
        };
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        tables: ResultTable[];
    }
    export const baseParameterLocalizationMap: Record<DevExpress.Analytics.Internal.DotnetTypes, DevExpress.Analytics.Utils.ILocalizableValue>;
    export const toDisplayedValueArray: (typeArray: DevExpress.Analytics.Internal.DotnetTypes[]) => DevExpress.Analytics.Utils.IDisplayedValue[];
    export interface IParameterTypeValue<T = unknown> {
        readonly value: string;
        readonly defaultValue: T;
        readonly specifics: DevExpress.Analytics.Internal.SpecificTypes;
        readonly valueConverter: (val: unknown, defaultValue?: T) => unknown;
        readonly disabled?: boolean;
    }
    export class DataSourceParameterTypeValue<T = unknown> implements IParameterTypeValue<T> {
        value: DevExpress.Analytics.Internal.DotnetTypes;
        defaultValue: T;
        readonly displayValue: string;
        readonly localizationId: string;
        readonly specifics: DevExpress.Analytics.Internal.SpecificTypes;
        readonly disabled: boolean;
        readonly valueConverter: (val: unknown, defaultValue?: T) => unknown;
        constructor(value: DevExpress.Analytics.Internal.DotnetTypes, defaultValue: T, valueConverter: (val: unknown, defaultVal?: T, type?: string) => unknown, specifics?: DevExpress.Analytics.Internal.SpecificTypes);
    }
    export const defaultGuidValue: string;
    export const defaultParameterTypes: DataSourceParameterTypeValue[];
    export class DataSourceParameter extends BaseModel implements ISerializableModel {
        private _serializationsInfo;
        _name: string;
        static _typeValues: DataSourceParameterTypeValue[];
        static _getTypeValue(typeName: string, resultType?: string): IParameterTypeValue;
        private _getTypeValue;
        private _tryConvertValue;
        private static _isValueValid;
        getEditorType(type: any): {
            header?: any;
            content?: any;
            custom?: any;
        };
        private _updateValueInfo;
        _valueInfo: DevExpress.Analytics.Serializer.Native.IValueAccessor<ISerializationInfo>;
        _value: string;
        private _isNull;
        private _expressionValue;
        private _previousResultType;
        private _parametersFunctions;
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer, _serializationsInfo?: DevExpress.Analytics.Utils.ISerializationInfoArray);
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<DataSourceParameter>): void;
        get specifics(): "string" | DevExpress.Analytics.Internal.SpecificTypes;
        isValid: boolean;
        name: string;
        value: string | DevExpress.Analytics.Widgets.IExpressionOptions;
        type: string;
        resultType: string;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        getInfoPropertyDependencies(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        isPropertyVisible(propName: string): boolean;
        getVisiblePropertyDependencies(propName: string): DevExpress.Analytics.Serializer.Native.DerivedSource[];
    }
    export const expressionSerializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export enum FederatedQueryExpressionType {
        SelectColumnExpression = 0,
        SelectExpression = 1,
        SelectAllColumnsExpression = 2,
        SelectAllNodeColumnsExpression = 3,
        SelectRowCountExpression = 4
    }
    export class FederatedQueryExpression extends BaseSerializableModel {
        constructor(model: object, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        name: string;
        alias: string;
        table: string;
        propertyName: string;
    }
    export class FederationSource extends BaseSerializableModel {
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer, pathParts?: string[], sourceName?: string);
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        getDataSourceName(): string;
        getPath(): string[];
        hasDataMember(): boolean;
        sourceName: string;
        dataMember: string;
    }
    export class CustomSqlQuery extends BaseSerializableModel implements ISqlQueryViewModel {
        parent: SqlDataSource;
        constructor(model: any, parent: SqlDataSource, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        sqlString: string;
        name: string;
        type: string;
        parameters: DataSourceParameter[];
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        generateName(): string;
    }
    export class TableQuery extends BaseSerializableModel implements ISqlQueryViewModel {
        parent: SqlDataSource;
        constructor(model: any, parent: SqlDataSource, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        name: string;
        type: string;
        filterString: string;
        parameters: DataSourceParameter[];
        tables(): {
            name: string;
            alias: string;
        }[];
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        generateName(): string;
    }
    export class StoredProcQuery extends BaseSerializableModel implements ISqlQueryViewModel {
        parent: SqlDataSource;
        constructor(model: any, parent: SqlDataSource, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        procName: string;
        name: string;
        type: string;
        parameters: DataSourceParameter[];
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        generateName(): string;
    }
    export interface IMasterDetailKeyColumn extends IModel {
        masterColumn: string;
        detailColumn: string;
        itemType?: string;
    }
    export class MasterDetailRelation extends BaseSerializableModel {
        _customName: string;
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        name: string;
        masterQuery: string;
        detailQuery: string;
        keyColumns: IMasterDetailKeyColumn[];
        createKeyColumn(): void;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
    }
    export interface IDataSourceBase {
        name: string;
        id: string;
    }
    export interface IDataSourceDBSchema extends IDataSourceBase {
        dbSchemaProvider: IDBSchemaProvider;
    }
    export class SqlDataSource extends BaseSerializableModel implements IDataSourceDBSchema {
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        createQuery(item: any, serializer: any): DevExpress.QueryBuilder.Utils.ISqlQueryViewModel;
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer, requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper);
        name: string;
        id: string;
        queries: DevExpress.QueryBuilder.Utils.ISqlQueryViewModel[];
        relations: MasterDetailRelation[];
        connection: SqlDataConnection;
        dbSchemaProvider: DBSchemaProvider;
        resultSet: ResultSet;
    }
    export enum JsonNodeType {
        Object = 0,
        Array = 1,
        Property = 2
    }
    export class JsonNode extends BaseSerializableModel {
        static from(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer): JsonNode;
        static toJsonNodes(value: JsonNode[], serializer: any, refs: any): any[];
        static toJsonNode(value: JsonNode, serializer: any, refs: any, recoursive?: boolean): any;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        name: string;
        type: string;
        nodes: JsonNode[];
        selected: boolean;
        value: any;
        nodeType: string;
        valueType: string;
        displayName: string;
    }
    export class JsonSchemaNode extends JsonNode {
        static from(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer): JsonSchemaNode;
        static toJson(value: JsonSchemaNode, serializer: any, refs: any): {};
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        nodeType: string;
        valueType: string;
        displayName: string;
        selected: boolean;
    }
    export class JsonSchemaRootNode extends JsonNode {
        private _rootElementList;
        static from(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer): JsonSchemaRootNode;
        static toJson(value: JsonSchemaRootNode, serializer: any, refs: any): {};
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        getRootElementPartList(allowObjectRootElements?: boolean): DevExpress.Analytics.Utils.IPathRequest[];
        private _fillRootElementList;
        private _getNextPath;
    }
    export const sourceQuerySerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export class SourceQuery extends Disposable {
        private _sourcePath?;
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer, sourceName?: string, _sourcePath?: string[]);
        sourceName: string;
        queryType: string;
        alias: string;
        name: string;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        getPath(): string[];
    }
    export const transformQuerySerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const transformationRuleSerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export class TransformQuery extends BaseSerializableModel implements IFederationQuery {
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        alias: string;
        queryType: string;
        transformationRules: FederationTransformationRule[];
        expressions: FederatedQueryExpression[];
        root: SourceQuery;
        get sources(): FederationSource[];
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        generateName(): string;
    }
    export class FederationTransformationRule extends BaseSerializableModel {
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        name: string;
        alias: string;
        unfold: boolean;
        flatten: boolean;
    }
    export const subNodeSerializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export class SubNode {
        constructor(model: any, serializer?: any);
        static serializeRelation(relation: DevExpress.QueryBuilder.Elements.Join): string[];
        static deserializeRelationModel(subNodeQuery: DevExpress.QueryBuilder.Internal.FederationTable, relations: DevExpress.QueryBuilder.Elements.Join[]): SubNode;
        private _parsePath;
        private _createCondition;
        private _conditionBinary;
        createRelationModel(query: DevExpress.QueryBuilder.Elements.QueryModelBase): DevExpress.QueryBuilder.Elements.Join[];
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        query: SourceQuery;
        condition: string;
        joinType: string;
    }
    export const selectQuerySerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export class SelectQuery extends BaseSerializableModel implements IFederationQuery {
        private _path?;
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer, _path?: string[]);
        alias: string;
        queryType: string;
        subNodes: SubNode[];
        expressions: FederatedQueryExpression[];
        root: SourceQuery;
        get sources(): FederationSource[];
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        generateName(): string;
        init(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer, rootPath?: string[]): void;
    }
    export class FederatedQueriesContainer extends BaseSerializableModel {
        dataSources: () => DevExpress.Analytics.Internal.IDataSourceInfo[];
        protected _serializer?: DevExpress.Analytics.Utils.IModelSerializer;
        constructor(model: object, dataSources: () => DevExpress.Analytics.Internal.IDataSourceInfo[], _serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        protected _dataSourceName(dataSource: DevExpress.Analytics.Internal.IDataSourceInfo): any;
        getQueryNameFromPath(path: string[]): string;
        getPathFromQueryName(sourceName: string): string[];
        createQuery(item: object, dataSource?: FederatedQueriesContainer): DevExpress.QueryBuilder.Utils.IFederationQuery;
        addSource(source: string | FederationSource, queryPath?: string[]): void;
        removeSource(sourceName: string): void;
        addSelectQuery(queryPath: string[], columnName?: string): void;
        removeQuery(queryName: string): void;
        removeExpression(columnName: string, queryPath: string[]): void;
        dispose(): void;
        name: string;
        id: string;
        queries: DevExpress.QueryBuilder.Utils.IFederationQuery[];
        sources: FederationSource[];
    }
    export const unionQuerySerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export enum UnionTypes {
        Union = 0,
        UnionAll = 1
    }
    export class UnionQuery extends FederatedQueriesContainer implements IFederationQuery {
        constructor(model: any, dataSources: () => DevExpress.Analytics.Internal.IDataSourceInfo[], serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        alias: string;
        queryType: string;
        unionType: string;
        unionElements: SelectQuery[];
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        generateName(): string;
    }
    export class FederationMasterDetailRelation extends MasterDetailRelation {
        static create(_relation: MasterDetailRelation): FederationMasterDetailRelation;
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
    }
    export interface ISerializableDataFederationDataSourceInfo {
        dataSource: any;
        dataSources: any;
    }
    export class SerializableDataFederationDataSource extends Disposable implements ISerializableDataFederationDataSourceInfo {
        private get _currentDataSources();
        private _collectDependentDataSources;
        constructor(dataSource: IFederationDataSource, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        dispose(): void;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        collectDependentDataSources(): any[];
        serialize(): ISerializableDataFederationDataSourceInfo;
        getSerializableFederationDataSourceInfo(): ISerializableDataFederationDataSourceInfo;
        serializer: DevExpress.Analytics.Utils.IModelSerializer;
        dataSources: any[];
        dataSource: IFederationDataSource;
    }
    export interface ISerializableSourceMapItem {
        dataSource: DevExpress.Analytics.Internal.IDataSourceInfo["data"];
        name: string;
    }
    export interface IFederationDataSource {
        name: string;
        serializableSourceMap: ISerializableSourceMapItem[];
        getSerializableModel: () => SerializableDataFederationDataSource;
    }
    export class FederationDataSource extends FederatedQueriesContainer implements IDataSourceBase, IFederationDataSource, IDataSourceDBSchema {
        dataSources: () => DevExpress.Analytics.Internal.IDataSourceInfo[];
        fielListProvider?: DevExpress.Analytics.Utils.IItemsProvider;
        private _serializableModel;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        getSerializableModel(): SerializableDataFederationDataSource;
        createQuery(item: object): DevExpress.QueryBuilder.Utils.IFederationQuery;
        updateSerializableModel(): void;
        constructor(model: object, dataSources: () => DevExpress.Analytics.Internal.IDataSourceInfo[], fielListProvider?: DevExpress.Analytics.Utils.IItemsProvider, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        dispose(): void;
        get dependentDataSources(): string[];
        relations: FederationMasterDetailRelation[];
        resultSet: ResultSet;
        dbSchemaProvider: IDBSchemaProvider;
        serializableSourceMap: ISerializableSourceMapItem[];
    }
    export interface IMongoDBCollection {
        databaseName: string;
        collectionName: string;
        alias: string;
        filterString: string;
        id: string;
    }
    export const mongoDBQuerySerializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export class MongoDBQuery extends BaseSerializableModel {
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        static fromCollection(state: IMongoDBCollection): MongoDBQuery;
        toCollection(): IMongoDBCollection;
        get hash(): string;
        constructor(model?: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        databaseName: string;
        collectionName: string;
        alias: string;
        filterString: string;
        id: string;
        schema: JsonSchemaRootNode;
    }
    export let getMongoDBSchemaCallback: (requestWrapper: DevExpress.QueryBuilder.Utils.RequestWrapper, dataSource: MongoDBDataSource, query: MongoDBQuery) => DevExpress.Analytics.Internal.DxPromise<JsonSchemaRootNode>;
    export function _setGetMongoDBSchemaCallback(func: any): void;
    export function _resetGetMongoDBSchemaCallback(): void;
    export class MongoDBSchemaProvider {
        private _dataSource;
        private _requestWrapper;
        private _schemaPromises;
        constructor(_dataSource: MongoDBDataSource, _requestWrapper: DevExpress.QueryBuilder.Utils.RequestWrapper);
        getQuerySchema(query: MongoDBQuery): DevExpress.Analytics.Internal.DxPromise<JsonSchemaRootNode>;
    }
    export class MongoDBDataConnection extends DataConnectionBase {
        static from(json: string): MongoDBDataConnection;
        serialize(): string;
    }
    export class MongoDBDataSource extends BaseSerializableModel implements IDataSourceBase {
        private _requestWrapper;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        saveQueries(): any[];
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer, _requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper);
        getAvailableCollections(): DevExpress.Analytics.Internal.DxPromise<IMongoDBCollectionsRespose>;
        getQuerySchema(query: MongoDBQuery): DevExpress.Analytics.Internal.DxPromise<JsonSchemaRootNode>;
        loadQueries(): DevExpress.Analytics.Internal.DxPromise<JsonSchemaRootNode[]>;
        name: string;
        id: string;
        schemaProvider: MongoDBSchemaProvider;
        queries: MongoDBQuery[];
        connection: MongoDBDataConnection;
    }
    export class ObjectDataMemberBase implements IDataMemberInfo {
        name: string;
        displayName: string;
        dataMember: string;
        constructor(model?: ObjectDataMemberBase);
    }
    export class ObjectParameter extends ObjectDataMemberBase {
        type: string;
        value: any;
        resultType: string;
        constructor(model?: ObjectParameter);
    }
    export abstract class ObjectDataSourceMethodBase extends ObjectDataMemberBase {
        parameters: ObjectParameter[];
        constructor(model: ObjectDataSourceMethodBase);
    }
    export class ObjectDataMember extends ObjectDataSourceMethodBase {
        static entireObject: () => string;
        isStatic: boolean;
        memberType: string;
        disabled: boolean;
        constructor(model: ObjectDataMember);
        static empty(): ObjectDataMember;
        isEntireObject(): boolean;
        isAvailable(): boolean;
    }
    export class ObjectCtor extends ObjectDataSourceMethodBase {
    }
    export class ObjectType extends ObjectDataMemberBase {
        ctors: ObjectCtor[];
        members: ObjectDataMember[];
        constructor(model: ObjectType);
        updateMembers(selectedCtor: ObjectCtor): void;
    }
    export class ObjectDataSource extends BaseSerializableModel implements IDataSourceBase {
        setState(state: DevExpress.Analytics.Wizard.IObjectDataSourceWizardState): void;
        name: string;
        id: string;
        selectedType: string;
        ctor: ObjectCtor;
        dataMember: ObjectDataMember;
    }
    export class JsonAuthenticationInfo extends BaseSerializableModel {
        static from(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer): JsonAuthenticationInfo;
        static toJson(value: JsonAuthenticationInfo, serializer: any, refs: any): any;
        getInfo(): {
            propertyName: string;
            modelName: string;
            defaultVal: string;
        }[];
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        password: string;
        userName: string;
    }
    export enum JsonParameterType {
        PathParameter = 0,
        QueryParameter = 1,
        Header = 2
    }
    export interface IJsonParameterViewModel extends IViewModel {
        itemType: string;
        setItemType: (value: string) => void;
        name: string;
        setName: (value: string) => void;
        editingValue: string;
        setEditingValue: (value: string) => void;
        isExpression: boolean;
        switchEditors: () => void;
        expression: DevExpress.Analytics.Widgets.IExpressionOptions;
        itemsProvider: DevExpress.Analytics.Utils.IItemsProvider;
        namePlaceholder: string;
        valuePlaceholder: string;
        nameValidationRules: Array<{
            type: string;
            message: string;
        }>;
        parameterTypes: typeof parameterTypes;
    }
    export class JsonParameter extends BaseSerializableModel<IJsonParameterViewModel> {
        rendersViewModel(): boolean;
        expression_Prefix: string;
        static from(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer): JsonParameter;
        static toJson(value: JsonParameter, serializer: any, refs: any): any;
        _initEditingProperties(): void;
        switchEditors(): void;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        itemType: string;
        name: string;
        namePlaceholder: () => string;
        valuePlaceholder: () => string;
        value: string;
        editingValue: string;
        expression: DevExpress.Analytics.Widgets.Internal.ExpressionOptions;
        isExpression: boolean;
        itemsProvider: DevExpress.Analytics.Utils.IItemsProvider;
        nameValidationRules: Array<{
            type: string;
            message: string;
        }>;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<JsonParameter>): void;
        createViewModel(): IJsonParameterViewModel;
    }
    const parameterTypes: {
        value: string;
        displayValue: string;
        localizationId: string;
    }[];
    export {};
    export interface IJsonSchemaProvider extends IItemsProvider {
        getJsonSchema: () => DevExpress.Analytics.Internal.DxPromise<JsonSchemaRootNode>;
    }
    export class JsonSchemaProvider extends Disposable implements IJsonSchemaProvider {
        private _requestWrapper;
        private _jsonSchemaPromise;
        private _jsonDataSource;
        private _jsonSchema;
        constructor(jsonDataSource: JsonDataSource, _requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper);
        reset(): void;
        mapToDataMemberContract(nodes: JsonNode[]): DevExpress.Analytics.Utils.IDataMemberInfo[];
        getSchemaByPath(pathRequest: DevExpress.Analytics.Utils.IPathRequest, jsonSchema: JsonSchemaNode): DevExpress.Analytics.Utils.IDataMemberInfo[];
        getItems: (IPathRequest: any) => DevExpress.Analytics.Internal.DxPromise<IDataMemberInfo[]>;
        getJsonSchema(parameters?: DevExpress.Analytics.Wizard.Internal.IParameter[]): DevExpress.Analytics.Internal.DxPromise<JsonSchemaRootNode>;
    }
    export class JsonSource extends BaseSerializableModel {
        private static _URIJSONSOURCE_TYPE;
        private static _CUSTOMJSONSOURCE_TYPE;
        static from(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer): JsonSource;
        static toJson(value: any, serializer: any, refs: any): any;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        constructor(model?: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        sourceType: string;
        uri: string;
        json: string;
        authenticationInfo: JsonAuthenticationInfo;
        headers: JsonParameter[];
        queryParameters: JsonParameter[];
        pathParameters: JsonParameter[];
        serialize(includeRootTag?: boolean): any;
        resetSource(): void;
        private _dropEncryptedSource;
    }
    export class JsonDataSource extends BaseSerializableModel implements IDataSourceBase {
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        clone(_serializer?: DevExpress.Analytics.Utils.IModelSerializer): JsonDataSource;
        static from(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer): JsonDataSource;
        static toJson(value: any, serializer: any, refs: any): any;
        constructor(model: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer, requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper);
        getSchema(parameters?: DevExpress.Analytics.Wizard.Internal.IParameter[]): DevExpress.Analytics.Internal.DxPromise<JsonSchemaRootNode>;
        name: string;
        id: string;
        connectionName: string;
        jsonSchemaProvider: JsonSchemaProvider;
        schema: JsonSchemaRootNode;
        rootElement: string;
        source: JsonSource;
    }
    export interface IDBSchemaProvider extends IItemsProvider {
        getDbTable: (tableName: string, path?: string) => DevExpress.Analytics.Internal.DxPromise<DBTable>;
        getDbSchema: () => DevExpress.Analytics.Internal.DxPromise<any>;
        getDbTables?: () => DevExpress.Analytics.Internal.DxPromise<any>;
        getDbViews?: () => DevExpress.Analytics.Internal.DxPromise<any>;
        getDbStoredProcedures?: () => DevExpress.Analytics.Internal.DxPromise<DBStoredProcedure[]>;
    }
    export class DBSchemaProvider extends Disposable implements IDBSchemaProvider {
        private _requestWrapper;
        private _dbSchema;
        private _dbTablesSchema;
        private _dbViewsSchema;
        private _dbStoredProceduresSchema;
        private _tables;
        private _tableRequests;
        connection: SqlDataConnection;
        private _getDBSchema;
        private _getDBStoredProcedures;
        constructor(connection: SqlDataConnection, _requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper);
        getDbViews(): DevExpress.Analytics.Internal.DxPromise<DBSchema>;
        getDbTables(): DevExpress.Analytics.Internal.DxPromise<DBSchema>;
        getItemByPath?: (path: DevExpress.Analytics.Utils.IPathRequest) => DevExpress.Analytics.Internal.DxPromise<IDataMemberInfo>;
        getValues?: (path: DevExpress.Analytics.Utils.IPathRequest) => DevExpress.Analytics.Internal.DxPromise<any[]>;
        getItems: (IPathRequest: any) => DevExpress.Analytics.Internal.DxPromise<IDataMemberInfo[]>;
        getDbSchema(): DevExpress.Analytics.Internal.DxPromise<DBSchema>;
        getDbStoredProcedures(): DevExpress.Analytics.Internal.DxPromise<DBStoredProcedure[]>;
        getDbTable(tableName: string, fullPath?: string): DevExpress.Analytics.Internal.DxPromise<DBTable>;
    }
}
declare module DevExpress.Analytics.Data.Internal {
    import DxPromise = DevExpress.Analytics.Internal.DxPromise;
    import Disposable = DevExpress.Analytics.Utils.Disposable;
    import IPathRequest = DevExpress.Analytics.Utils.IPathRequest;
    import IDataMemberInfo = DevExpress.Analytics.Utils.IDataMemberInfo;
    import IItemsProvider = DevExpress.Analytics.Utils.IItemsProvider;
    import IDBSchemaProvider = DevExpress.Analytics.Data.IDBSchemaProvider;
    import DBTable = DevExpress.Analytics.Data.DBTable;
    import RequestWrapper = DevExpress.QueryBuilder.Utils.RequestWrapper;
    import JsonDataSource = DevExpress.Analytics.Data.JsonDataSource;
    import IParameter = DevExpress.Analytics.Wizard.Internal.IParameter;
    import JsonSchemaRootNode = DevExpress.Analytics.Data.JsonSchemaRootNode;
    import INamedQueryViewModel = DevExpress.QueryBuilder.Utils.INamedQueryViewModel;
    import SqlDataConnection = DevExpress.Analytics.Data.SqlDataConnection;
    import DBSchema = DevExpress.Analytics.Data.DBSchema;
    import DBStoredProcedure = DevExpress.Analytics.Data.DBStoredProcedure;
    export function deserializeToCollection<T>(model: any[], createItem: (itemModel: any) => T, _collection?: T[]): T[];
    export class DBSchemaFederationDataSourceProvider extends Disposable implements IDBSchemaProvider {
        private _rootItems;
        getDbSchema(): DevExpress.Analytics.Internal.DxPromise<IDataMemberInfo[]>;
        getItems: (path: DevExpress.Analytics.Utils.IPathRequest) => DevExpress.Analytics.Internal.DxPromise<IDataMemberInfo[]>;
        getDbTable(tableName: string, path: string): DevExpress.Analytics.Internal.DxPromise<DBTable>;
        dispose(): void;
        constructor(itemsProvider: DevExpress.Analytics.Utils.IItemsProvider);
    }
    export function _processJsonSchemaResponse(schema: DevExpress.Analytics.Internal.DxPromise<string>): DevExpress.Analytics.Internal.DxPromise<JsonSchemaRootNode>;
    export let getJsonSchemaCallback: (requestWrapper: DevExpress.QueryBuilder.Utils.RequestWrapper, jsonDataSource: DevExpress.Analytics.Data.JsonDataSource, parameters?: DevExpress.Analytics.Wizard.Internal.IParameter[]) => DevExpress.Analytics.Internal.DxPromise<JsonSchemaRootNode>;
    export function _setGetJsonSchemaCallback(func: any): void;
    export function _resetGetJsonSchemaCallback(): void;
    export function generateQueryUniqueName(queries: DevExpress.QueryBuilder.Utils.INamedQueryViewModel[], query: DevExpress.QueryBuilder.Utils.INamedQueryViewModel, nameProperty?: string): any;
    export function getDBSchemaCallback({ requestWrapper, connection, tables, getTables, getViews }: {
        requestWrapper: DevExpress.QueryBuilder.Utils.RequestWrapper;
        connection: DevExpress.Analytics.Data.SqlDataConnection;
        tables: DevExpress.Analytics.Data.DBTable[];
        getViews?: boolean;
        getTables?: boolean;
    }): DevExpress.Analytics.Internal.DxPromise<DBSchema>;
    export function getDBStoredProceduresCallback(requestWrapper: DevExpress.QueryBuilder.Utils.RequestWrapper, connection: DevExpress.Analytics.Data.SqlDataConnection): DevExpress.Analytics.Internal.DxPromise<DBStoredProcedure[]>;
}
declare module DevExpress.Analytics.Data.Metadata {
    import ISerializationInfoArray = DevExpress.Analytics.Utils.ISerializationInfoArray;
    import IModelSerializer = DevExpress.Analytics.Utils.IModelSerializer;
    import ConnectionOptions = DevExpress.Analytics.Data.ConnectionOptions;
    import BaseSerializableModel = DevExpress.Analytics.Elements.BaseSerializableModel;
    export const dataConnectionSerializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export class DataConnectionBase extends BaseSerializableModel {
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        constructor(model?: any, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        name: string;
        parameteres: string;
        fromAppConfig: boolean;
        options: DevExpress.Analytics.Data.ConnectionOptions;
    }
    export function validateName(nameCandidate: string): boolean;
    export const dsParameterNameValidationRules: Array<any>;
    export const parameterValueSerializationsInfo: {
        propertyName: string;
        displayName: string;
        localizationId: string;
        editor: DevExpress.Analytics.Utils.IEditorInfo;
    };
    export const dsParameterSerializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export function storedProcParameterSerializationsInfo(type: string): any[];
    export const federationDataSourceSerializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const sourceSerializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const customQuerySerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const tableQuerySerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const storedProcQuerySerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const masterDetailKeyColumnSerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const masterDetailRelationSerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
}
declare module DevExpress.QueryBuilder.Widgets {
    import IExpressionEditorFunction = DevExpress.Analytics.Widgets.Internal.IExpressionEditorFunction;
    export const expressionFunctions: DevExpress.Analytics.Widgets.Internal.IExpressionEditorFunction[];
}
declare module DevExpress.Analytics.Diagram {
    import ISerializationInfo = DevExpress.Analytics.Utils.ISerializationInfo;
    import ISerializationInfoArray = DevExpress.Analytics.Utils.ISerializationInfoArray;
    import ControlsFactory = DevExpress.Analytics.Utils.ControlsFactory;
    import ElementModel = DevExpress.Analytics.Elements.ElementModel;
    import IModelSerializer = DevExpress.Analytics.Utils.IModelSerializer;
    import Size = DevExpress.Analytics.Elements.Size;
    import Point = DevExpress.Analytics.Elements.Point;
    import IPoint = DevExpress.Analytics.Elements.IPoint;
    import IStyleContainer = DevExpress.Analytics.Internal.IStyleContainer;
    import ChangeSignal = DevExpress.Analytics.Serializer.Native.ChangeSignal;
    import DerivedSource = DevExpress.Analytics.Serializer.Native.DerivedSource;
    import PropertyChangedEventArgs = DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs;
    import ISurfaceElementViewModel = DevExpress.Analytics.Elements.ISurfaceElementViewModel;
    import SurfaceElementBase = DevExpress.Analytics.Elements.SurfaceElementBase;
    import ISurfaceContext = DevExpress.Analytics.Elements.ISurfaceContext;
    import IUnitProperties = DevExpress.Analytics.Internal.IUnitProperties;
    import Margins = DevExpress.Analytics.Elements.Margins;
    import SubscribableProperty = DevExpress.Analytics.Serializer.Native.SubscribableProperty;
    import SurfaceZoom = DevExpress.Analytics.Elements.SurfaceZoom;
    import ISelectionTarget = DevExpress.Analytics.Internal.ISelectionTarget;
    import IValueAccessor = DevExpress.Analytics.Serializer.Native.IValueAccessor;
    import IMargins = DevExpress.Analytics.Elements.IMargins;
    import MeasureUnit = DevExpress.Analytics.Internal.MeasureUnit;
    import BaseEmptyModel = DevExpress.Analytics.Serializer.Native.BaseEmptyModel;
    import DesignerRootModel = DevExpress.Analytics.Internal.DesignerRootModel;
    import DesignerRootPublishers = DevExpress.Analytics.Internal.DesignerRootPublishers;
    import IDesignerRootViewModel = DevExpress.Analytics.Internal.IDesignerRootViewModel;
    import DragDropHandler = DevExpress.Analytics.Internal.DragDropHandler;
    import SurfaceSelection = DevExpress.Analytics.Internal.SurfaceSelection;
    import UndoEngine = DevExpress.Analytics.Utils.UndoEngine;
    import SnapLinesHelper = DevExpress.Analytics.Internal.SnapLinesHelper;
    import DragHelperContent = DevExpress.Analytics.Internal.DragHelperContent;
    import GroupObject = DevExpress.Analytics.Internal.GroupObject;
    import MaybeAccessor = DevExpress.Analytics.Serializer.Native.MaybeAccessor;
    export const name: DevExpress.Analytics.Utils.ISerializationInfo;
    export const text: DevExpress.Analytics.Utils.ISerializationInfo;
    export const size: DevExpress.Analytics.Utils.ISerializationInfo;
    export const location: DevExpress.Analytics.Utils.ISerializationInfo;
    export const sizeLocation: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const unknownSerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const diagramControlsFactory: DevExpress.Analytics.Utils.ControlsFactory<string>;
    export class DiagramElementBaseModel extends ElementModel {
        getControlFactory(): DevExpress.Analytics.Utils.ControlsFactory;
        constructor(control: any, parent: DevExpress.Analytics.Elements.ElementModel, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        name: string;
        size: DevExpress.Analytics.Elements.Size;
        location: DevExpress.Analytics.Elements.Point;
    }
    export const diagramElementSerializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export enum PointSide {
        East = 0,
        South = 1,
        North = 2,
        West = 3
    }
    export const GRID_SIZE = 10;
    export function determineConnectingPoints<T extends {
        rightConnectionPoint: IConnectingPoint;
        leftConnectionPoint: IConnectingPoint;
    }>(startObject: T, endObject: T): {
        start: IConnectingPoint;
        end: IConnectingPoint;
    };
    export interface IConnectingPoint {
        location: DevExpress.Analytics.Elements.IPoint;
        side: PointSide;
    }
    export class ConnectingPointModel extends DiagramElementBaseModel implements IConnectingPoint {
        constructor(control: any, parent: DiagramElementBaseModel, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        parentModel: DiagramElementBaseModel;
        percentOffsetX: number;
        percentOffsetY: number;
        side: PointSide;
    }
    export const connectingPointSerializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export class ConnectionPointModel extends DiagramElementBaseModel implements IStyleContainer {
        constructor(control: any, parent: ConnectorModel, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        ownX: number;
        ownY: number;
        location: DevExpress.Analytics.Elements.Point;
        connectingPoint: IConnectingPoint;
    }
    export const connectionPointSerializationInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export class ConnectorModel extends DiagramElementBaseModel {
        static MIN_LINE_THICKNESS: number;
        getX(): number;
        getY(): number;
        getWidth(): number;
        getHeight(): number;
        constructor(control: any, parent: DevExpress.Analytics.Elements.ElementModel, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        protected endChanged: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        protected geometrySources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        startPoint: ConnectionPointModel;
        endPoint: ConnectionPointModel;
    }
    export class RoutedConnectorModel extends ConnectorModel {
        private _isUpdating;
        getX(): number;
        getY(): number;
        getWidth(): number;
        getHeight(): number;
        _fixPoint(point: DevExpress.Analytics.Elements.IPoint, side: PointSide): void;
        _getStartPointSide(): PointSide;
        _getEndPointSide(): PointSide;
        private _getPower;
        private _getRatio;
        constructor(control: any, parent: DevExpress.Analytics.Elements.ElementModel, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        protected geometrySources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<RoutedConnectorModel>): void;
        private _updateFreezeRoute;
        private _updateRoute;
        seriesNumber: number;
        routePoints: DevExpress.Analytics.Elements.IPoint[];
        freezeRoute: boolean;
        beginUpdate(): void;
        endUpdate(): void;
    }
    export interface IDiagramElementBaseSurfaceViewModel extends ISurfaceElementViewModel {
        positionWidthWithoutMargins: number;
        positionLineHeightWithoutMargins: number;
        contenttemplate: string;
        template: string;
        selectiontemplate: string;
    }
    export class DiagramElementBaseSurface<M extends DiagramElementBaseModel = DiagramElementBaseModel> extends SurfaceElementBase<M> {
        static _unitProperties: DevExpress.Analytics.Internal.IUnitProperties<DiagramElementBaseModel>;
        createViewModel(): IDiagramElementBaseSurfaceViewModel;
        constructor(control: M, context: DevExpress.Analytics.Elements.ISurfaceContext, unitProperties: DevExpress.Analytics.Internal.IUnitProperties<M>);
        template: string;
        selectiontemplate: string;
        contenttemplate: string;
        margin: number;
        positionWidthWithoutMargins: number;
        positionLineHeightWithoutMargins: number;
    }
    export class DiagramModel extends DiagramElementBaseModel {
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        constructor(diagramSource: any);
        controls: DiagramElementBaseModel[];
        name: string;
        pageWidth: number;
        pageHeight: number;
        margins: DevExpress.Analytics.Elements.Margins;
    }
    export const margins: DevExpress.Analytics.Utils.ISerializationInfo;
    export const pageWidth: DevExpress.Analytics.Utils.ISerializationInfo;
    export const pageHeight: DevExpress.Analytics.Utils.ISerializationInfo;
    export const diagramSerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export interface IDiagramSurfaceViewModel extends ISurfaceElementViewModel {
        pageWidth: number;
        pageHeight: number;
        zoom: number;
        controls: IDiagramElementBaseSurfaceViewModel[];
    }
    export class DiagramSurface extends SurfaceElementBase<DiagramModel> implements ISelectionTarget, ISurfaceContext {
        static _unitProperties: DevExpress.Analytics.Internal.IUnitProperties<DiagramModel>;
        createViewModel(): IDiagramSurfaceViewModel;
        constructor(diagram: DiagramModel, zoom?: DevExpress.Analytics.Elements.SurfaceZoom);
        _getChildrenHolderName(): string;
        measureUnit: DevExpress.Analytics.Internal.MeasureUnit;
        dpi: number;
        zoom: number;
        pageWidth: number;
        pageHeight: number;
        zoomAccessor: DevExpress.Analytics.Serializer.Native.IValueAccessor<number>;
        controls: DiagramElementBaseSurface[];
        allowMultiselect: boolean;
        checkParent(surfaceParent: DevExpress.Analytics.Internal.ISelectionTarget): boolean;
        _parent: DevExpress.Analytics.Internal.ISelectionTarget;
        get parent(): DevExpress.Analytics.Internal.ISelectionTarget;
        set parent(newVal: DevExpress.Analytics.Internal.ISelectionTarget);
        templateName: string;
        protected getChildrenCollectionSource(): DevExpress.Analytics.Serializer.Native.SubscribableProperty;
        margins: DevExpress.Analytics.Elements.IMargins;
    }
    export interface IConnectionPointSurfaceViewModel extends ISurfaceElementViewModel {
        relativeX: number;
        relativeY: number;
    }
    interface IConnectorEndsSurface extends BaseEmptyModel {
        startPoint: ConnectionPointSurface;
        endPoint: ConnectionPointSurface;
    }
    interface IConnectorEndsModel {
        startPoint: ConnectionPointModel;
        endPoint: ConnectionPointModel;
    }
    export function assignConnectionPointSurface(surface: IConnectorEndsSurface, control: IConnectorEndsModel, context: DevExpress.Analytics.Elements.ISurfaceContext, end: "startPoint" | "endPoint"): void;
    export class ConnectionPointSurface extends SurfaceElementBase<ConnectionPointModel> {
        static _unitProperties: DevExpress.Analytics.Internal.IUnitProperties<ConnectionPointModel>;
        createViewModel(): IConnectionPointSurfaceViewModel;
        constructor(control: ConnectionPointModel, context: DevExpress.Analytics.Elements.ISurfaceContext);
        template: string;
        selectiontemplate: string;
        relativeX: number;
        relativeY: number;
        protected readContainer(): DiagramSurface;
    }
    export {};
    export interface IRoutePoint {
        readonly x: number;
        readonly y: number;
        modelPoint: DevExpress.Analytics.Elements.IPoint;
    }
    export interface IRouteLineWrapper {
        position: {
            top: number;
            left: number;
            width: number;
            height: number;
        };
        isVerticalLine: boolean;
        isLocked: boolean;
        resizeHandler: (params: {
            delta: {
                dx: number;
                dy: number;
            };
        }) => void;
        resizeStopped: () => void;
    }
    export interface IRoutedConnectorSurfaceViewModel extends IDiagramElementBaseSurfaceViewModel {
        isVisible: boolean;
        showArrow: boolean;
        showRightArrow: boolean;
        routePointsSet: string;
        connectorID: number;
        routeLineWrappers: IRouteLineWrapper[];
        startPoint: IConnectionPointSurfaceViewModel;
        endPoint: IConnectionPointSurfaceViewModel;
    }
    export class RoutedConnectorSurface extends DiagramElementBaseSurface<RoutedConnectorModel> {
        private static _connectorsCount;
        private _connectorID;
        createViewModel(): IRoutedConnectorSurfaceViewModel;
        private _createRoutePoint;
        private _createRouteLineWrapper;
        _routePoints: IRoutePoint[];
        private _updateRoutePoints;
        constructor(control: RoutedConnectorModel, context: DevExpress.Analytics.Elements.ISurfaceContext);
        template: string;
        selectiontemplate: string;
        startPoint: ConnectionPointSurface;
        endPoint: ConnectionPointSurface;
        isVisible: boolean;
        showArrow: boolean;
        showRightArrow: boolean;
        routePointsSet: string;
        routeLineWrappers: IRouteLineWrapper[];
        connectorID: () => number;
    }
    export interface IConnectorSurfaceViewModel extends IDiagramElementBaseSurfaceViewModel {
        startX: number;
        startY: number;
        endX: number;
        endY: number;
        startPoint: IConnectionPointSurfaceViewModel;
        endPoint: IConnectionPointSurfaceViewModel;
    }
    export class ConnectorSurface extends DiagramElementBaseSurface<ConnectorModel> {
        createViewModel(): IConnectorSurfaceViewModel;
        constructor(control: ConnectorModel, context: DevExpress.Analytics.Elements.ISurfaceContext);
        template: string;
        selectiontemplate: string;
        startPoint: ConnectionPointSurface;
        endPoint: ConnectionPointSurface;
    }
    export interface IConnectingPointSurfaceViewModel extends IDiagramElementBaseSurfaceViewModel {
        zoom: number;
    }
    export class ConnectingPointSurface extends DiagramElementBaseSurface<ConnectingPointModel> {
        static _unitProperties: DevExpress.Analytics.Internal.IUnitProperties<ConnectingPointModel>;
        createViewModel(): IConnectingPointSurfaceViewModel;
        constructor(control: ConnectingPointModel, context: DevExpress.Analytics.Elements.ISurfaceContext);
        template: string;
        selectiontemplate: string;
        contenttemplate: string;
    }
    export class DiagramElementModel extends DiagramElementBaseModel {
        constructor(control: any, parent: DevExpress.Analytics.Elements.ElementModel, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        connectingPoints: ConnectingPointModel[];
        text: string;
        type: string;
    }
    export interface IDiagramElementSurfaceViewModel extends IDiagramElementBaseSurfaceViewModel {
        text: string;
        type: string;
        connectingPoints: IConnectingPointSurfaceViewModel[];
    }
    export class DiagramElementSurface extends DiagramElementBaseSurface<DiagramElementModel> {
        createViewModel(): IDiagramElementSurfaceViewModel;
        constructor(control: DiagramElementModel, context: DevExpress.Analytics.Elements.ISurfaceContext);
        _getChildrenHolderName(): string;
        contenttemplate: string;
        connectingPoints: ConnectingPointSurface[];
    }
    export function registerControls(): void;
    export interface IDiagramRootViewModel extends IDesignerRootViewModel {
        connectionPointDragHandler: DevExpress.Analytics.Internal.DragDropHandler;
        connectingPointDragHandler: DevExpress.Analytics.Internal.DragDropHandler;
    }
    export class DiagramRootModel extends DesignerRootModel<IDiagramRootViewModel> {
        connectionPointDragHandler: DevExpress.Analytics.Internal.DragDropHandler;
        connectingPointDragHandler: DevExpress.Analytics.Internal.DragDropHandler;
        protected publishers(): DevExpress.Analytics.Internal.DesignerRootPublishers<IDiagramRootViewModel>;
    }
    export {};
    export {};
    export class ConnectionPointDragHandler extends DragDropHandler {
        constructor(surface: () => DevExpress.Analytics.Elements.ISurfaceContext, selection: DevExpress.Analytics.Internal.SurfaceSelection, undoEngine: () => DevExpress.Analytics.Utils.UndoEngine, snapHelper: DevExpress.Analytics.Internal.SnapLinesHelper, dragHelperContent: DevExpress.Analytics.Internal.DragHelperContent);
        startDrag(control: DevExpress.Analytics.Internal.ISelectionTarget): void;
        drag(event: MouseEvent, uiElement: any): void;
        doStopDrag(): void;
        currentConnectionPoint: ConnectionPointSurface;
    }
    export class ConnectingPointDragHandler extends DragDropHandler {
        constructor(surface: () => DevExpress.Analytics.Elements.ISurfaceContext, selection: DevExpress.Analytics.Internal.SurfaceSelection, undoEngine: () => DevExpress.Analytics.Utils.UndoEngine, snapHelper: DevExpress.Analytics.Internal.SnapLinesHelper, dragHelperContent: DevExpress.Analytics.Internal.DragHelperContent);
        startDrag(control: DevExpress.Analytics.Internal.ISelectionTarget): void;
        drag(event: MouseEvent, uiElement: any): void;
        doStopDrag(): void;
        startConnectingPoint: ConnectingPointSurface;
        newConnector: ConnectorModel;
        get newConnectorSurface(): ConnectorSurface;
    }
    export const groups: DevExpress.Analytics.Internal.GroupObject;
    export function createDiagramDesigner(element: HTMLElement, diagramSource: DevExpress.Analytics.Serializer.Native.MaybeAccessor<unknown>, localization?: any, rtl?: boolean): DiagramRootModel;
}
declare module DevExpress.QueryBuilder.Internal {
    import ColumnExpression = DevExpress.QueryBuilder.Elements.ColumnExpression;
    import QueryModelBase = DevExpress.QueryBuilder.Elements.QueryModelBase;
    import ISerializationInfoArray = DevExpress.Analytics.Utils.ISerializationInfoArray;
    import IModelSerializer = DevExpress.Analytics.Utils.IModelSerializer;
    import DBColumn = DevExpress.Analytics.Data.DBColumn;
    import AllColumnsModel = DevExpress.QueryBuilder.Elements.AllColumnsModel;
    import ColumnModel = DevExpress.QueryBuilder.Elements.ColumnModel;
    import Table = DevExpress.QueryBuilder.Elements.Table;
    import ElementModel = DevExpress.Analytics.Elements.ElementModel;
    import IDBSchemaProvider = DevExpress.Analytics.Data.IDBSchemaProvider;
    import SubNode = DevExpress.Analytics.Data.SubNode;
    import FederatedQueryExpression = DevExpress.Analytics.Data.FederatedQueryExpression;
    import FederationDataSource = DevExpress.Analytics.Data.FederationDataSource;
    import IDataSourceBase = DevExpress.Analytics.Data.IDataSourceBase;
    import RelationColumnInfo = DevExpress.QueryBuilder.Elements.RelationColumnInfo;
    import QuerySurface = DevExpress.QueryBuilder.Elements.QuerySurface;
    import TableSurface = DevExpress.QueryBuilder.Elements.TableSurface;
    import DxPromise = DevExpress.Analytics.Internal.DxPromise;
    import IPathRequest = DevExpress.Analytics.Utils.IPathRequest;
    import IDataMemberInfo = DevExpress.Analytics.Utils.IDataMemberInfo;
    import JsonNode = DevExpress.Analytics.Data.JsonNode;
    import FieldListProvider = DevExpress.Analytics.Internal.FieldListProvider;
    import IDataSourceInfo = DevExpress.Analytics.Internal.IDataSourceInfo;
    import MaybeAccessor = DevExpress.Analytics.Serializer.Native.MaybeAccessor;
    import SqlDataConnection = DevExpress.Analytics.Data.SqlDataConnection;
    import IRebuildSchemaResponse = DevExpress.QueryBuilder.Utils.IRebuildSchemaResponse;
    import ISelectStatementResponse = DevExpress.QueryBuilder.Utils.ISelectStatementResponse;
    import SqlDataSource = DevExpress.Analytics.Data.SqlDataSource;
    import DataConnectionBase = DevExpress.Analytics.Data.Metadata.DataConnectionBase;
    import ICommonBindingCustomizationHandler = DevExpress.Analytics.Internal.ICommonBindingCustomizationHandler;
    import ICommonCallbacksHandler = DevExpress.Analytics.Internal.ICommonCallbacksHandler;
    import JSQueryBuilder = DevExpress.Querybuilder.JSQueryBuilder;
    import DragDropHandler = DevExpress.Analytics.Internal.DragDropHandler;
    import UndoEngine = DevExpress.Analytics.Utils.UndoEngine;
    import SurfaceSelection = DevExpress.Analytics.Internal.SurfaceSelection;
    import SnapLinesHelper = DevExpress.Analytics.Internal.SnapLinesHelper;
    import DragHelperContent = DevExpress.Analytics.Internal.DragHelperContent;
    import TreeListItemModel = DevExpress.Analytics.Widgets.Internal.TreeListItemModel;
    import ISelectionTarget = DevExpress.Analytics.Internal.ISelectionTarget;
    import RoutedConnectorSurface = DevExpress.Analytics.Diagram.RoutedConnectorSurface;
    import BaseRenderingModel = DevExpress.Analytics.Serializer.Native.BaseRenderingModel;
    import IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel;
    import PropertyChangedEventArgs = DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs;
    import DesignerRootModel = DevExpress.Analytics.Internal.DesignerRootModel;
    import DesignerRootPublishers = DevExpress.Analytics.Internal.DesignerRootPublishers;
    import IDesignerRootViewModel = DevExpress.Analytics.Internal.IDesignerRootViewModel;
    import IAIExpressionGeneratorViewModel = DevExpress.Analytics.Widgets.IAIExpressionGeneratorViewModel;
    import IItemsProvider = DevExpress.Analytics.Utils.IItemsProvider;
    import QueryModel = DevExpress.QueryBuilder.Elements.QueryModel;
    import QueryBuilderObjectsProvider = DevExpress.QueryBuilder.Widgets.Internal.QueryBuilderObjectsProvider;
    import IObjectPropertiesViewModel = DevExpress.Analytics.Widgets.IObjectPropertiesViewModel;
    import ObjectProperties = DevExpress.Analytics.Widgets.ObjectProperties;
    import ITreeListOptions = DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
    import GroupObject = DevExpress.Analytics.Internal.GroupObject;
    import ControlProperties = DevExpress.Analytics.Internal.ControlProperties;
    import TabInfo = DevExpress.Analytics.Utils.TabInfo;
    import IControlPropertiesModel = DevExpress.Analytics.Internal.IControlPropertiesModel;
    import IValueAccessor = DevExpress.Analytics.Serializer.Native.IValueAccessor;
    import TreeListController = DevExpress.Analytics.Widgets.Internal.TreeListController;
    import IQueryBuilderOptions = DevExpress.Querybuilder.IQueryBuilderOptions;
    import DxDeferred = DevExpress.Analytics.Internal.DxDeferred;
    import IJQueryWrapper = DevExpress.Analytics.Internal.IJQueryWrapper;
    export class ColumnExpressionCollectionHelper {
        private static columnCache;
        static addToColumnCache(collection: DevExpress.QueryBuilder.Elements.ColumnExpression[]): void;
        static clearCache(): void;
        static find(collection: DevExpress.QueryBuilder.Elements.ColumnExpression[], tableName: string, columnName: string): DevExpress.QueryBuilder.Elements.ColumnExpression;
        static findByName(collection: DevExpress.QueryBuilder.Elements.ColumnExpression[], actualName: string): DevExpress.QueryBuilder.Elements.ColumnExpression;
        static removeDependend(collection: DevExpress.QueryBuilder.Elements.ColumnExpression[], tableName: string): void;
        static toExpresson(column: DevExpress.QueryBuilder.Elements.ColumnExpression, columns: DevExpress.QueryBuilder.Elements.ColumnExpression[], value: any): void;
        static setUniqueAlias(collection: DevExpress.QueryBuilder.Elements.ColumnExpression[], alias: any): string;
        static createNew(query: DevExpress.QueryBuilder.Elements.QueryModelBase, collection: DevExpress.QueryBuilder.Elements.ColumnExpression[], tableName: string, columnName: string): DevExpress.QueryBuilder.Elements.ColumnExpression;
        static addNew(query: DevExpress.QueryBuilder.Elements.QueryModelBase, collection: DevExpress.QueryBuilder.Elements.ColumnExpression[], table: string, column: string, lazy?: boolean): DevExpress.QueryBuilder.Elements.ColumnExpression;
        static remove(collection: DevExpress.QueryBuilder.Elements.ColumnExpression[], tableName: string, columnName: string, lazy?: boolean): void;
        static columnTypeToFederated(type: any): string;
        static federatedTypeToColumn(type: any): string;
    }
    export class FederationColumnModel extends ColumnModel {
        constructor(model: any, dbColumn: DevExpress.Analytics.Data.DBColumn, parent: DevExpress.QueryBuilder.Elements.Table, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
    }
    export class FederationAllColumnsModel extends AllColumnsModel {
        constructor(parent: DevExpress.QueryBuilder.Elements.Table, serializer?: any);
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
    }
    export const federationQuerySerializationsInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
    export class FederationQueryModel extends QueryModelBase {
        private _dbSchemaProvider?;
        private serializer?;
        private static emptyModel;
        protected _initializeTable(table: FederationTable): void;
        private _createTableViewModel;
        constructor(querySource: any, dataSource: DevExpress.Analytics.Data.IDataSourceBase, _dbSchemaProvider?: DevExpress.Analytics.Data.IDBSchemaProvider, parametersMode?: string, serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        dispose(): void;
        serialize(includeRootTag?: boolean): any;
        createChild(info: any, model?: any, path?: string[]): DevExpress.Analytics.Elements.ElementModel;
        cerateJoinCondition(parentColumn: DevExpress.QueryBuilder.Elements.ColumnModel, nestedColumn: DevExpress.QueryBuilder.Elements.ColumnModel): DevExpress.QueryBuilder.Elements.RelationColumnInfo;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        tables: FederationTable[];
        expressions: DevExpress.Analytics.Data.FederatedQueryExpression[];
        subNodes: DevExpress.Analytics.Data.SubNode[];
        rootModel: FederationTable;
        dataSource: DevExpress.Analytics.Data.FederationDataSource;
        controlType: string;
        defaultPageHeight: number;
        topOffset: number;
    }
    export class FederationQuerySurface extends QuerySurface {
    }
    export class FederationTable extends Table {
        constructor(model: any, parent: FederationQueryModel, pathParts: string[], serializer?: DevExpress.Analytics.Utils.IModelSerializer);
        queryType: string;
        path: string[];
        get pathString(): string;
        sourceName: string;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        getPath(): string[];
        createChildColumn(item: DevExpress.Analytics.Data.DBColumn): FederationColumnModel;
        displaySourceName: string;
    }
    export class FederationTableSurface extends TableSurface {
        titletemplate: string;
    }
    export class JsonSchemaFieldListProviderFactory {
        static _getNodesByPath(pathRequest: DevExpress.Analytics.Utils.IPathRequest, parentNode: DevExpress.Analytics.Data.JsonNode): DevExpress.Analytics.Data.JsonNode[];
        static _getInnerItemsByPath(pathRequest: DevExpress.Analytics.Utils.IPathRequest, parentNode: DevExpress.Analytics.Data.JsonNode): DevExpress.Analytics.Utils.IDataMemberInfo[];
        static _createFieldListCallback(createRootNode: () => DevExpress.Analytics.Internal.DxPromise<JsonNode>): (pathRequest: DevExpress.Analytics.Utils.IPathRequest) => DevExpress.Analytics.Internal.DxPromise<IDataMemberInfo[]>;
        static _nodetoDataMemberInfo(node: DevExpress.Analytics.Data.JsonNode): DevExpress.Analytics.Utils.IDataMemberInfo;
        static create(createRootNode: () => DevExpress.Analytics.Internal.DxPromise<JsonNode>, rootItems: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IDataSourceInfo[]>): DevExpress.Analytics.Internal.FieldListProvider;
    }
    export function wrapGetSelectStatement(callback?: (connection: DevExpress.Analytics.Data.SqlDataConnection, queryJSON: string) => DevExpress.Analytics.Internal.DxPromise<ISelectStatementResponse>): (connection: DevExpress.Analytics.Data.SqlDataConnection, queryJSON: string) => DevExpress.Analytics.Internal.DxPromise<ISelectStatementResponse>;
    export function wrapRebuildResultSchema(callback?: (dataSource: DevExpress.Analytics.Data.SqlDataSource, queryName?: string, relationsEditing?: boolean) => DevExpress.Analytics.Internal.DxPromise<IRebuildSchemaResponse>): (dataSource: DevExpress.Analytics.Data.SqlDataSource, queryName?: string, relationsEditing?: boolean) => DevExpress.Analytics.Internal.DxPromise<IRebuildSchemaResponse>;
    export function wrapGetFederationdResultSchema(callback?: (dataSource: DevExpress.Analytics.Data.FederationDataSource) => DevExpress.Analytics.Internal.DxPromise<{
        resultSchemaJSON: string;
    }>): (dataSource: DevExpress.Analytics.Data.FederationDataSource) => DevExpress.Analytics.Internal.DxPromise<{
        resultSchemaJSON: string;
    }>;
    export function serializeDataConnection(connection: DevExpress.Analytics.Data.Metadata.DataConnectionBase): string;
    export interface IQueryBuilderPublicCallback<T> {
        SaveQueryRequested?: (sender: T, serializedData: any) => void;
    }
    export interface IQueryBuilderCustomizationHandler extends ICommonCallbacksHandler<DevExpress.Querybuilder.JSQueryBuilder, QueryBuilderRootModel> {
        saveQueryRequested?: (serializedData: any) => void;
    }
    export interface IJSQueryBuilderCallbacks extends IQueryBuilderCustomizationHandler, IQueryBuilderPublicCallback<DevExpress.Querybuilder.JSQueryBuilder>, ICommonBindingCustomizationHandler<DevExpress.Querybuilder.JSQueryBuilder> {
    }
    export class DbObjectDragDropHandler extends DragDropHandler {
        private _undoEngine;
        private _querySurface;
        protected _query: () => DevExpress.QueryBuilder.Elements.QueryModelBase;
        protected suggestLocation(newControl: DevExpress.QueryBuilder.Elements.Table, query: DevExpress.QueryBuilder.Elements.QueryModelBase): void;
        getDropCallback: (undoEngine: () => DevExpress.Analytics.Utils.UndoEngine, suggestLocation: boolean) => (item: DevExpress.Analytics.Widgets.Internal.TreeListItemModel, query: DevExpress.QueryBuilder.Elements.QueryModelBase) => DevExpress.QueryBuilder.Elements.Table;
        constructor(surface: () => DevExpress.QueryBuilder.Elements.QuerySurface, selection: DevExpress.Analytics.Internal.SurfaceSelection, _undoEngine: () => DevExpress.Analytics.Utils.UndoEngine, snapHelper: DevExpress.Analytics.Internal.SnapLinesHelper, dragHelperContent: DevExpress.Analytics.Internal.DragHelperContent);
        startDrag(draggable: any): void;
        doStopDrag(uiElement: any, _: any): void;
        addControl(control: any, dropTargetSurface: any, size: any): void;
    }
    export class ColumnDragHandler extends DragDropHandler {
        private querySurface;
        private undoEngine;
        dragColumn: DevExpress.QueryBuilder.Elements.ColumnModel;
        private _dragConditionSurface;
        private _scrollProcessor;
        private _needToCreateRelation;
        constructor(querySurface: () => DevExpress.QueryBuilder.Elements.QuerySurface, selection: DevExpress.Analytics.Internal.SurfaceSelection, undoEngine: () => DevExpress.Analytics.Utils.UndoEngine, snapHelper: DevExpress.Analytics.Internal.SnapLinesHelper, dragHelperContent: DevExpress.Analytics.Internal.DragHelperContent);
        startDrag(control: DevExpress.Analytics.Internal.ISelectionTarget): void;
        setConnectorPoints(cursorPosition: {
            top: number;
            left: number;
        }): void;
        drag(event: MouseEvent, uiElement: any): void;
        doStopDrag(): void;
        dragDropConnector: DevExpress.Analytics.Diagram.RoutedConnectorSurface;
        getDragColumn(): DevExpress.QueryBuilder.Elements.ColumnModel;
    }
    export interface IQueryBuilderPreviewDialogViewModel extends IViewModel {
        isLoading: boolean;
        isVisible: boolean;
        title: string;
        template: string;
        data: unknown;
        okButtonText: string;
        okButtonHandler: () => void;
        onHiding: () => void;
        onHidden: () => void;
        container: (element: HTMLElement) => HTMLElement;
    }
    export interface IQueryBuilderPreviewDialogOptions {
        template: string;
        title: () => string;
        data: unknown;
        container: (element: HTMLElement) => HTMLElement;
        onHidden?: () => void;
    }
    export class QueryBuilderPreviewDialog extends BaseRenderingModel<IQueryBuilderPreviewDialogViewModel> {
        private _options;
        deferredUpdateViewModel(): boolean;
        constructor(_options: IQueryBuilderPreviewDialogOptions);
        isLoading: boolean;
        isVisible: boolean;
        get template(): string;
        get data(): unknown;
        get title(): string;
        get okButtonText(): string;
        hide(): void;
        onHiding(): void;
        onHidden(): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<QueryBuilderPreviewDialog>): void;
        createViewModel(): IQueryBuilderPreviewDialogViewModel;
    }
    /// <reference types="jquery" />
    export interface IQueryBuilderRootViewModel extends IDesignerRootViewModel {
        columnDragHandler: DevExpress.Analytics.Internal.DragDropHandler;
        connectionPointDragHandler: DevExpress.Analytics.Internal.DragDropHandler;
        aiExpressionGenerator: DevExpress.Analytics.Widgets.IAIExpressionGeneratorViewModel;
        columnsLoadingMsg: () => string;
        findControl: (sender: unknown, event: JQueryEventObject) => void;
        getDisplayNameByPath: (path: string, value: string) => DevExpress.Analytics.Internal.DxPromise<string>;
    }
    export class QueryBuilderRootModel extends DesignerRootModel<IQueryBuilderRootViewModel> {
        model: DevExpress.QueryBuilder.Elements.QueryModel;
        surface: DevExpress.QueryBuilder.Elements.QuerySurface;
        columnDragHandler: ColumnDragHandler;
        connectionPointDragHandler: ColumnDragHandler;
        fieldDragHandler: DbObjectDragDropHandler;
        fieldListProvider: DevExpress.QueryBuilder.Widgets.Internal.QueryBuilderObjectsProvider;
        dataBindingsProvider: DevExpress.QueryBuilder.Widgets.Internal.QueryBuilderObjectsProvider;
        parametersBindingsProvider: DevExpress.Analytics.Utils.IItemsProvider;
        dataBindingsGroupProvider: DevExpress.QueryBuilder.Widgets.Internal.QueryBuilderObjectsProvider;
        selectStatmentPreview: QueryBuilderPreviewDialog;
        dataPreview: QueryBuilderPreviewDialog;
        findControl: (s: any, e: JQueryEventObject) => void;
        showPreview: () => void;
        showStatement: () => void;
        setQuerySource: (querySource: object) => void;
        columnsLoadingMsg?: () => string;
        updateSurfaceSize: () => void;
        updateSurface: () => void;
        getDisplayNameByPath: (path: string, value: string) => DevExpress.Analytics.Internal.DxPromise<string>;
        protected publishers(): DevExpress.Analytics.Internal.DesignerRootPublishers<IQueryBuilderRootViewModel>;
    }
    export interface ITabModel {
        editableObject: DevExpress.Analytics.Serializer.Native.IValueAccessor<IControlPropertiesModel>;
        properties: DevExpress.Analytics.Widgets.IObjectPropertiesViewModel;
    }
    export interface IItemPropertiesTabModel extends ITabModel {
        fieldListModel: {
            treeListOptions: DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
        };
        searchPlaceholder: () => string;
    }
    export class AccordionTabInfo extends TabInfo {
        static _getSelectedItemPropertyName(model: any): string;
        static _createWrappedObject(query: DevExpress.Analytics.Serializer.Native.IValueAccessor<QueryModel>, commonModel: IItemPropertiesTabModel, designerModel: DevExpress.Analytics.Internal.DesignerRootModel, showParameters: boolean): DevExpress.Analytics.Internal.IControlPropertiesModel;
        static _createGroups(editableObject: DevExpress.Analytics.Serializer.Native.IValueAccessor<IControlPropertiesModel>, showParameters: boolean): DevExpress.Analytics.Internal.GroupObject;
        static _createQBPropertyGrid(query: DevExpress.Analytics.Serializer.Native.IValueAccessor<QueryModel>, commonModel: IItemPropertiesTabModel, designerModel: DevExpress.Analytics.Internal.DesignerRootModel, showParameters: boolean): DevExpress.Analytics.Internal.ControlProperties;
        private _getGroupByName;
        constructor(query: DevExpress.Analytics.Serializer.Native.IValueAccessor<QueryModel>, itemPropertiesTabInfoModel: IItemPropertiesTabModel, designerModel: DevExpress.Analytics.Internal.DesignerRootModel, showParameters: boolean);
        model: DevExpress.Analytics.Internal.ControlProperties;
    }
    export class SelectedTabInfo extends TabInfo {
        model: DevExpress.Analytics.Widgets.ObjectProperties;
        constructor(model: DevExpress.Analytics.Widgets.ObjectProperties);
    }
    export {};
    export function registerControls(): void;
    export class QueryBuilderTreeListController extends TreeListController {
        private undoEngine;
        private query;
        private _dragDropHandler;
        constructor(undoEngine: () => DevExpress.Analytics.Utils.UndoEngine, query: () => DevExpress.QueryBuilder.Elements.QueryModel, dragDropHandler: DbObjectDragDropHandler);
        dblClickHandler(item: DevExpress.Analytics.Widgets.Internal.TreeListItemModel): void;
    }
    export interface IQueryBuilderSurfaceCreator {
        options: DevExpress.Querybuilder.IQueryBuilderOptions;
        creator: (options: DevExpress.Querybuilder.IQueryBuilderOptions) => DevExpress.QueryBuilder.Elements.QueryModelBase;
        updateModel: (model: QueryBuilderRootModel) => void;
    }
    export function updateQueryBuilderSurfaceContentSize(getRoot: () => DevExpress.Analytics.Internal.IJQueryWrapper, setSurfaceSize: (value: number) => void, surface: DevExpress.Analytics.Serializer.Native.IValueAccessor<QuerySurface>, updateLayoutCallbacks?: Array<() => void>): () => void;
    export function createIsLoadingFlag(model: DevExpress.Analytics.Serializer.Native.IValueAccessor<QueryModel>, dbSchemaProvider: DevExpress.Analytics.Serializer.Native.IValueAccessor<IDBSchemaProvider>): DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean> & {
        dispose: () => void;
    };
    export function createQueryBuilder(element: HTMLElement, options: DevExpress.Querybuilder.IQueryBuilderOptions, callbacks: IQueryBuilderCustomizationHandler, applyBindings?: boolean): DevExpress.Analytics.Internal.DxDeferred<QueryBuilderRootModel>;
    export function createQueryBuilderSurface(element: HTMLElement, options: DevExpress.Querybuilder.IQueryBuilderOptions, queryCreator: (options: DevExpress.Querybuilder.IQueryBuilderOptions) => DevExpress.QueryBuilder.Elements.QueryModelBase): QueryBuilderRootModel;
    export {};
    export class FederatedUnionQueryBuilderTreeListController extends TreeListController {
        dragDropHandler: DevExpress.Analytics.Internal.DragDropHandler;
        dblClickHandler: (item: DevExpress.Analytics.Widgets.Internal.TreeListItemModel) => void;
        itemsFilter(item: DevExpress.Analytics.Utils.IDataMemberInfo, path?: string, model?: DevExpress.Analytics.Widgets.Internal.TreeListItemModel): boolean;
        isDraggable(item: DevExpress.Analytics.Widgets.Internal.TreeListItemModel): boolean;
        constructor(dragDropHandler: DevExpress.Analytics.Internal.DragDropHandler, dblClickHandler: (item: DevExpress.Analytics.Widgets.Internal.TreeListItemModel) => void);
    }
    export class FederatedTransformQueryBuilderTreeListController extends FederatedUnionQueryBuilderTreeListController {
        itemsFilter(item: DevExpress.Analytics.Utils.IDataMemberInfo, path: string, model: DevExpress.Analytics.Widgets.Internal.TreeListItemModel): boolean;
        hasItems(item: DevExpress.Analytics.Utils.IDataMemberInfo): boolean;
    }
}
declare module DevExpress.Analytics.Wizard {
    import IDisposable = DevExpress.Analytics.Utils.IDisposable;
    import ChangeSignal = DevExpress.Analytics.Serializer.Native.ChangeSignal;
    import IRenderingModel = DevExpress.Analytics.Serializer.Native.IRenderingModel;
    import BaseRenderingModel = DevExpress.Analytics.Serializer.Native.BaseRenderingModel;
    import IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel;
    import PropertyChangedEventArgs = DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs;
    import SqlDataSource = DevExpress.Analytics.Data.SqlDataSource;
    import ISqlQueryViewModel = DevExpress.QueryBuilder.Utils.ISqlQueryViewModel;
    import RequestWrapper = DevExpress.QueryBuilder.Utils.RequestWrapper;
    import Disposable = DevExpress.Analytics.Utils.Disposable;
    import IDataSourceInfo = DevExpress.Analytics.Internal.IDataSourceInfo;
    import FederationDataSource = DevExpress.Analytics.Data.FederationDataSource;
    import JsonDataSource = DevExpress.Analytics.Data.JsonDataSource;
    import MongoDBDataSource = DevExpress.Analytics.Data.MongoDBDataSource;
    import ObjectDataSource = DevExpress.Analytics.Data.ObjectDataSource;
    import ObjectCtor = DevExpress.Analytics.Data.ObjectCtor;
    import ObjectDataMember = DevExpress.Analytics.Data.ObjectDataMember;
    import ObjectType = DevExpress.Analytics.Data.ObjectType;
    import DxPromise = DevExpress.Analytics.Internal.DxPromise;
    import JsonTreeNodeItemsProvider = DevExpress.Analytics.Wizard.Internal.JsonTreeNodeItemsProvider;
    import IPathRequest = DevExpress.Analytics.Utils.IPathRequest;
    import IDataMemberInfo = DevExpress.Analytics.Utils.IDataMemberInfo;
    import JsonNode = DevExpress.Analytics.Data.JsonNode;
    import JsonSchemaRootNode = DevExpress.Analytics.Data.JsonSchemaRootNode;
    import IJsonDataSourceWizardCallbacks = DevExpress.Analytics.Wizard.Internal.IJsonDataSourceWizardCallbacks;
    import IDataSourceBase = DevExpress.Analytics.Data.IDataSourceBase;
    import ITreeListOptions = DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
    import IObjectPropertiesViewModel = DevExpress.Analytics.Widgets.IObjectPropertiesViewModel;
    import IItemsProvider = DevExpress.Analytics.Utils.IItemsProvider;
    import DesignerRootModel = DevExpress.Analytics.Internal.DesignerRootModel;
    import ChooseObjectMemberParameters = DevExpress.Analytics.Wizard.Internal.ChooseObjectMemberParameters;
    import IChooseObjectParametersViewModel = DevExpress.Analytics.Wizard.Internal.IChooseObjectParametersViewModel;
    import IParametersViewModelConverter = DevExpress.Analytics.Wizard.Internal.IParametersViewModelConverter;
    import IKoCollectionEditorOptions = DevExpress.Analytics.Widgets.Internal.IKoCollectionEditorOptions;
    import IQueryBuilderPopupViewModel = DevExpress.Analytics.Wizard.Internal.IQueryBuilderPopupViewModel;
    import QueryBuilderPopup = DevExpress.Analytics.Wizard.Internal.QueryBuilderPopup;
    import ISqlQueryControl = DevExpress.Analytics.Wizard.Internal.ISqlQueryControl;
    import ISqlQueryControlViewModel = DevExpress.Analytics.Wizard.Internal.ISqlQueryControlViewModel;
    import EventPropertyManager = DevExpress.Analytics.Utils.EventPropertyManager;
    import IValueAccessor = DevExpress.Analytics.Serializer.Native.IValueAccessor;
    import LoadPanelOptions = DevExpress.ui.dxLoadPanel.Properties;
    import IMongoDBDataBaseDescription = DevExpress.QueryBuilder.Utils.IMongoDBDataBaseDescription;
    import Properties = DevExpress.ui.dxDataGrid.Properties;
    import IMongoDBCollection = DevExpress.Analytics.Data.IMongoDBCollection;
    import FilterStringOptions = DevExpress.Analytics.Widgets.FilterStringOptions;
    import FieldListProvider = DevExpress.Analytics.Internal.FieldListProvider;
    import MongoDBQuery = DevExpress.Analytics.Data.MongoDBQuery;
    import TableQuery = DevExpress.Analytics.Data.TableQuery;
    import ISelectStatementResponse = DevExpress.QueryBuilder.Utils.ISelectStatementResponse;
    import IDataSourceWizardCallbacks = DevExpress.Analytics.Wizard.Internal.IDataSourceWizardCallbacks;
    import IWizardPageStyle = DevExpress.Analytics.Wizard.Internal.IWizardPageStyle;
    import MasterDetailRelation = DevExpress.Analytics.Data.MasterDetailRelation;
    import ResultSet = DevExpress.Analytics.Data.ResultSet;
    import IMasterDetailEditorViewModel = DevExpress.QueryBuilder.Widgets.Internal.IMasterDetailEditorViewModel;
    import MasterDetailEditor = DevExpress.QueryBuilder.Widgets.Internal.MasterDetailEditor;
    import IRebuildSchemaResponse = DevExpress.QueryBuilder.Utils.IRebuildSchemaResponse;
    import ITreeListController = DevExpress.Analytics.Widgets.Internal.ITreeListController;
    import IAction = DevExpress.Analytics.Utils.IAction;
    import IFederationQuery = DevExpress.QueryBuilder.Utils.IFederationQuery;
    import FederatedQueriesHelper = DevExpress.QueryBuilder.Widgets.Internal.FederatedQueriesHelper;
    import TreeNode = DevExpress.Analytics.Wizard.Internal.TreeNode;
    import MultiQueryTreeListItemFactory = DevExpress.Analytics.Wizard.Internal.MultiQueryTreeListItemFactory;
    import DBSchemaItemsProvider = DevExpress.Analytics.Wizard.Internal.DBSchemaItemsProvider;
    import TreeLeafNode = DevExpress.Analytics.Wizard.Internal.TreeLeafNode;
    import CustomSqlQuery = DevExpress.Analytics.Data.CustomSqlQuery;
    import SelectStatementPopup = DevExpress.Analytics.Wizard.Internal.SelectStatementPopup;
    import ParametersTreeListRootItem = DevExpress.Analytics.Wizard.Internal.ParametersTreeListRootItem;
    import ChooseObjectDataMembers = DevExpress.Analytics.Wizard.Internal.ChooseObjectDataMembers;
    import IChooseObjectDataMembersViewModel = DevExpress.Analytics.Wizard.Internal.IChooseObjectDataMembersViewModel;
    import ChooseObjectTypes = DevExpress.Analytics.Wizard.Internal.ChooseObjectTypes;
    import IChooseObjectTypesViewModel = DevExpress.Analytics.Wizard.Internal.IChooseObjectTypesViewModel;
    import IMultiQueryDataSourceWizardCallbacks = DevExpress.Analytics.Wizard.Internal.IMultiQueryDataSourceWizardCallbacks;
    import WizardSectionPosition = DevExpress.Analytics.Wizard.Internal.WizardSectionPosition;
    import WizardPageSectionFactory = DevExpress.Analytics.Wizard.Internal.WizardPageSectionFactory;
    import WizardPageProcessor = DevExpress.Analytics.Wizard.Internal.WizardPageProcessor;
    import WizardPageSection = DevExpress.Analytics.Wizard.Internal.WizardPageSection;
    export const __loadingStateFunctionName = "__loadingState";
    export const __nextActionFunctionName = "__nextAction";
    export const __previousActionFunctionName = "__previousActionFunctionName";
    export const __finishActionFunctionName = "__finishActionFunctionName";
    /// <reference types="jquery" />
    export interface IWizardPage extends Partial<DevExpress.Analytics.Serializer.Native.IRenderingModel>, IDisposable {
        commit: () => JQueryPromise<any>;
        initialize: (state: any, stateChanged?: boolean) => JQueryPromise<any>;
        canFinish: () => boolean;
        canNext: () => boolean;
        onChange?: (callback: () => void) => void;
        _changed?: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        _onExit?: (goForward: boolean) => void;
        changeAlways?: boolean;
    }
    export interface IWizardPageMetadata<T extends IWizardPage> {
        setState: (data: any, state: any) => void;
        getState: (state: any) => any;
        resetState: (state: any, defaultState?: any) => void;
        create: () => T;
        canNext?: (page: T) => boolean;
        canFinish?: (page: T) => boolean;
        template: string;
        description?: string;
        alwaysShowTitle?: boolean;
    }
    export class PageFactory {
        registerMetadata<T extends IWizardPage>(pageId: string, metadata: IWizardPageMetadata<T>): void;
        getMetadata(pageId: string): IWizardPageMetadata<IWizardPage>;
        unregisterMetadata(pageId: string): void;
        reset(): void;
        metadata: {
            [key: string]: IWizardPageMetadata<IWizardPage>;
        };
    }
    export const DataSourceWizardPageId: {
        ChoosePredefinedDataSourcePage: string;
        ChooseDataSourceTypePage: string;
        ConfigureMasterDetailRelationshipsPage: string;
    };
    export const SqlDataSourceWizardPageId: {
        ChooseConnectionPage: string;
        ConfigureQueryPage: string;
        ConfigureParametersPage: string;
        MultiQueryConfigurePage: string;
        MultiQueryConfigureParametersPage: string;
        FederatedQueryConfigurePage: string;
    };
    export const FederationDataSourceWizardPageId: {
        FederatedQueryConfigurePage: string;
        FederatedMasterDetailRelationshipsPage: string;
    };
    export const JsonDataSourceWizardPageId: {
        ChooseJsonSourcePage: string;
        ChooseJsonSchemaPage: string;
        ChooseConnectionPage: string;
        SpecifyJsonConnectionPage: string;
    };
    export const MongoDBDataSourceWizardPageId: {
        ChooseMongoDBDataConnectionPage: string;
        ChooseMongoDBCollectionPage: string;
        ChooseMongoDBSchemaPage: string;
    };
    export const ObjectDataSourceWizardPageId: {
        ChooseTypesPage: string;
        ChooseDataMembersPage: string;
        ConfigureParametersPage: string;
    };
    export const FullscreenDataSourceWizardPageId: {
        ChooseDataSourceTypePage: string;
        SpecifySqlDataSourceSettingsPage: string;
        SpecifyJsonDataSourceSettingsPage: string;
        SpecifyMongoDBDataSourceSettingsPage: string;
        SpecifyObjectDataSourceSettingsPage: string;
        SpecifyFederationDataSourceSettingsPage: string;
        SelectDataSourcePage: string;
    };
    export const FullscreenDataSourceWizardSectionId: {
        SpecifyJsonConnectionPage: string;
        ChooseJsonSchemaPage: string;
        ChooseJsonSourcePage: string;
        ChooseMongoDBDataConnectionPage: string;
        ChooseMongoDBCollectionsPage: string;
        ChooseMongoDBSchemaPage: string;
        ChooseSqlConnectionPage: string;
        ConfigureFederatedQueriesPage: string;
        ConfigureFederatedMasterDetailRelationshipsPage: string;
        ConfigureQueryPage: string;
        ConfigureQueryParametersPage: string;
        ConfigureMasterDetailRelationshipsPage: string;
    };
    /// <reference types="jquery" />
    export class WizardPageBase<TState = any, TResult = any, TViewModel extends DevExpress.Analytics.Serializer.Native.IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel> extends BaseRenderingModel<TViewModel> implements IWizardPage {
        rendersViewModel(): boolean;
        changeAlways: boolean;
        dispose(): void;
        commit(): JQuery.Promise<TResult, any, any>;
        protected _onChange: () => void;
        private _navigateOnChange;
        onChange(callback: any): void;
        _changed: ((callback: () => void) => () => void) & {
            notify: () => void;
        };
        notifyStateChanged(): void;
        notifyActionsChanged(): void;
        initialize(state: TState, stateChanged?: boolean): JQuery.Promise<any, any, any>;
        canNext(): boolean;
        canFinish(): boolean;
        [__nextActionFunctionName]: () => void;
        [__previousActionFunctionName]: () => void;
        [__loadingStateFunctionName]: (active: boolean) => void;
        [__finishActionFunctionName]: () => void;
    }
    /// <reference types="jquery" />
    export interface ITypeItem {
        text: string;
        imageClassName: string;
        imageTemplateName: string;
        type?: number;
    }
    export enum DataSourceType {
        NoData = 0,
        Sql = 1,
        Json = 2,
        Object = 3,
        Federation = 4,
        MongoDB = 5
    }
    export class TypeItem implements ITypeItem {
        constructor(textDefault: string, textID: string, imageClassName: string, imageTemplateName: string, type: number);
        text: string;
        imageClassName: string;
        imageTemplateName: string;
        type: number;
    }
    export interface IChooseDataSourceTypePageViewModel extends IViewModel {
        typeItems: ITypeItem[];
        selectedItem: ITypeItem;
        textToSearch: string;
        itemClick: (item: ITypeItem) => void;
        goToNextPage: () => void;
        typePageCssClass: string;
        typeItemCssClass: string;
        typeImageCssClass: string;
        typeTextCssClass: string;
        isSelected: (item: ITypeItem) => boolean;
    }
    export class ChooseDataSourceTypePage<TState extends IDataSourceWizardState = IDataSourceWizardState, TViewModel extends IChooseDataSourceTypePageViewModel = IChooseDataSourceTypePageViewModel> extends WizardPageBase<TState, TState, TViewModel> {
        protected _dataSourceTypeOptions: _DataSourceWizardOptions;
        constructor(_dataSourceTypeOptions: _DataSourceWizardOptions);
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseDataSourceTypePage<TState, TViewModel>>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseDataSourceTypePage<TState, TViewModel>>): void;
        createViewModel(): TViewModel;
        canNext(): boolean;
        canFinish(): boolean;
        protected _isItemSelected(selectedItem: ITypeItem, item: ITypeItem): boolean;
        _itemClick: (item: ITypeItem) => void;
        _IsSelected: (item: ITypeItem) => boolean;
        _goToNextPage(): void;
        commit(): JQuery.Promise<TState, any, any>;
        protected _createTypeItems(): ITypeItem[];
        initialize(state: IDataSourceWizardState): JQuery.Promise<void, any, any>;
        typeItems: ITypeItem[];
        selectedItem: ITypeItem;
        _textToSearch: string;
        _extendCssClass: (rightPath: string) => string;
    }
    export function _registerChooseDataSourceTypePage(factory: PageFactory, dataSourceTypeOptions: _DataSourceWizardOptions): void;
    export class _SqlDataSourceWrapper extends Disposable {
        sqlDataSourceJSON?: string;
        sqlDataSource: DevExpress.Analytics.Data.SqlDataSource;
        private _queryIndex;
        get sqlQuery(): DevExpress.QueryBuilder.Utils.ISqlQueryViewModel;
        setSqlQuery(val: DevExpress.QueryBuilder.Utils.ISqlQueryViewModel): void;
        saveCustomQueries(): any[];
        save(): string;
        customQueries: DevExpress.QueryBuilder.Utils.ISqlQueryViewModel[];
        constructor(sqlDataSourceJSON?: string, queryName?: string, requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper);
    }
    export interface ISqlDataSourceWizardState {
        name?: string;
        queryName?: string;
        sqlDataSourceJSON?: string;
        relations?: string[];
        customQueries?: string[];
    }
    export interface IJsonDataSourceWizardState {
        dataSourceName?: string;
        jsonScheme?: string;
        rootElement?: string;
        jsonSource?: string;
        newConnectionName?: string;
        connectionName?: string;
    }
    export interface IMongoDBDataSourceWizardState {
        dataSourceName?: string;
        connectionJson?: string;
        queries?: string[];
        collections?: string[];
    }
    export interface IObjectDataSourceWizardState {
        dataSourceName?: string;
        selectedType?: string;
        dataMember?: DevExpress.Analytics.Data.ObjectDataMember;
        ctor?: DevExpress.Analytics.Data.ObjectCtor;
        context?: string;
        selectedObjectType?: DevExpress.Analytics.Data.ObjectType;
    }
    export interface IFederationDataSourceWizardState {
        name?: string;
        federationDataSourceJSON?: string;
        relations?: string[];
        federatedQueries?: string[];
    }
    export interface IDataSourceWizardState {
        dataSourceType?: DataSourceType;
        sqlDataSourceWizard?: ISqlDataSourceWizardState;
        jsonDataSourceWizard?: IJsonDataSourceWizardState;
        mongoDBDataSourceWizard?: IMongoDBDataSourceWizardState;
        objectDataSourceWizard?: IObjectDataSourceWizardState;
        federationDataSourceWizard?: IFederationDataSourceWizardState;
        dataSourceId?: string;
        predefinedDataSourceName?: string;
    }
    export let _restoreSqlDataSourceFromState: (state?: ISqlDataSourceWizardState, requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper, dataSourceId?: string) => _SqlDataSourceWrapper;
    export const _setRestoreSqlDataSourceFromState: (func: (state?: ISqlDataSourceWizardState, requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper, dataSourceId?: string) => _SqlDataSourceWrapper) => void;
    export const _resetRestoreSqlDataSourceFromState: () => void;
    export const _restoreFederationDataSourceFromState: (state: IFederationDataSourceWizardState, usedDataSources: () => DevExpress.Analytics.Internal.IDataSourceInfo[], dataSourceId?: string) => DevExpress.Analytics.Data.FederationDataSource;
    export let _restoreJsonDataSourceFromState: (state: IJsonDataSourceWizardState, requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper, dataSourceId?: string) => DevExpress.Analytics.Data.JsonDataSource;
    export function _setRestoreJsonDataSourceFromState(func: (state: IJsonDataSourceWizardState, requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper, dataSourceId?: string) => DevExpress.Analytics.Data.JsonDataSource): void;
    export function _resetRestoreJsonDataSourceFromState(): void;
    export let _restoreMongoDBDataSourceFromState: (state: IMongoDBDataSourceWizardState, requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper, dataSourceId?: string) => DevExpress.Analytics.Data.MongoDBDataSource;
    export function _setRestoreMongoDBDataSourceFromState(func: (state: IMongoDBDataSourceWizardState, requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper, dataSourceId?: string) => DevExpress.Analytics.Data.MongoDBDataSource): void;
    export function _resetRestoreMongoDBDataSourceFromState(): void;
    export function _restoreObjectDataSourceFromState(state: IObjectDataSourceWizardState, requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper, dataSourceId?: string): DevExpress.Analytics.Data.ObjectDataSource;
    export function _createDefaultDataSourceWizardState(sqlDataSourceWizardState?: ISqlDataSourceWizardState, jsonDataSourceWizardState?: IJsonDataSourceWizardState, objectDataSourceWizardState?: IObjectDataSourceWizardState, federationDataSourceWizardState?: IFederationDataSourceWizardState, mongoDBDataSourceWizardState?: IMongoDBDataSourceWizardState): IDataSourceWizardState;
    export interface IConnectionStringDefinition {
        name: string;
        description?: string;
    }
    export interface IDataSourceWizardConnectionStrings {
        sql: () => IConnectionStringDefinition[];
        json: () => IConnectionStringDefinition[];
        mongodb: () => IConnectionStringDefinition[];
    }
    export interface IConnectionStringDefinitions {
        sql?: IConnectionStringDefinition[];
        json?: IConnectionStringDefinition[];
        mongodb?: IConnectionStringDefinition[];
    }
    export class _WrappedWizardPage extends Disposable {
        pageId: string;
        page: IWizardPage;
        template: string;
        description?: string;
        dispose(): void;
        resetCommitedState(): void;
        private _lastCommitedState;
        private _isInitialized;
        private _initDef;
        isChanged: boolean;
        onChange: (callback: () => void) => void;
        constructor(pageId: string, page: IWizardPage, template: string, description?: string);
        get pageViewModel(): unknown;
        commit(): DevExpress.Analytics.Internal.DxPromise<any>;
        initialize(state: any, force?: boolean, stateChanged?: boolean): DevExpress.Analytics.Internal.DxPromise<any>;
    }
    export class StateManager {
        private globalState;
        private pageFactory;
        private defaultState;
        private _getPageState;
        constructor(globalState: any, pageFactory: PageFactory);
        setPageState(pageId: string, data: any): void;
        getPageState(pageId: string): any;
        resetPageState(pageId: string): void;
        getCurrentState(): any;
        reset(): void;
    }
    export class PageIterator<T = any> extends Disposable {
        pageFactory: PageFactory;
        stateManager: StateManager;
        private _onResetPage;
        dispose(): void;
        private _pages;
        private _currentIndex;
        private __resetPages;
        private _nextPage;
        private _getNextExistingPage;
        _resetPages(): void;
        private _getNextNewPage;
        constructor(pageFactory: PageFactory, stateManager: StateManager, _onResetPage?: (page: _WrappedWizardPage) => void);
        _getStartPage(pageId?: string): _WrappedWizardPage;
        _getNextPage(): DevExpress.Analytics.Internal.DxPromise<_WrappedWizardPage>;
        _getPreviousPage(): DevExpress.Analytics.Internal.DxPromise<_WrappedWizardPage>;
        _goToPage(pageId: string): DevExpress.Analytics.Internal.DxPromise<_WrappedWizardPage>;
        _getCurrentPage(): _WrappedWizardPage;
        _getCurrentState(): T;
        getNextPageId(pageId?: string): string;
    }
    /// <reference types="jquery" />
    export interface IChooseConnectionPageViewModel<TItem = IConnectionStringDefinition> extends IViewModel {
        connectionStrings: TItem[];
        selectedConnectionString: TItem[];
        onSelectionChanged: (e: {
            addedItems?: TItem[];
        }) => void;
    }
    export class ChooseSqlConnectionPage extends WizardPageBase<ISqlDataSourceWizardState, ISqlDataSourceWizardState, IChooseConnectionPageViewModel> {
        private _readConnectionStrings;
        private _getSqlConnectionsCallback?;
        private _listSelection;
        constructor(_readConnectionStrings: () => IConnectionStringDefinition[], _getSqlConnectionsCallback?: () => DevExpress.Analytics.Internal.DxPromise<IConnectionStringDefinition[]>);
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseSqlConnectionPage>): void;
        createViewModel(): IChooseConnectionPageViewModel;
        private _selectConnection;
        initialize(state: ISqlDataSourceWizardState): JQuery.Promise<any, any, any>;
        canNext(): boolean;
        commit(): JQuery.Promise<ISqlDataSourceWizardState, any, any>;
        _connectionStrings: IConnectionStringDefinition[];
        _selectedConnectionString: IConnectionStringDefinition[];
    }
    export function _registerChooseSqlConnectionPage(factory: PageFactory, connectionStrings: () => IConnectionStringDefinition[], getSqlConnectionsCallback?: () => DevExpress.Analytics.Internal.DxPromise<IConnectionStringDefinition[]>): void;
    export interface IChooseAvailableItemPageOperation {
        text: string;
        createNew: boolean;
    }
    export interface IChooseAvailableItemPageViewModel<TItem = IConnectionStringDefinition> extends IViewModel {
        canCreateNew: boolean;
        createNew: boolean;
        items: TItem[];
        selectedItems: TItem[];
        onSelectionChanged: (e: {
            addedItems?: TItem[];
        }) => void;
        operations: IChooseAvailableItemPageOperation[];
        selectedOperation: IChooseAvailableItemPageOperation;
        onSelectedOperationChanged: (e: {
            value: IChooseAvailableItemPageOperation;
        }) => void;
        displayExpr: (item: TItem) => string;
        onDblClick: () => void;
    }
    export class ChooseAvailableItemPage<TItem extends IConnectionStringDefinition = IConnectionStringDefinition, TViewModel extends IChooseAvailableItemPageViewModel<TItem> = IChooseAvailableItemPageViewModel<TItem>> extends WizardPageBase<any, any, TViewModel> {
        private _readItems;
        private _getJsonConnectionsCallback?;
        items: TItem[];
        private _listSelection;
        constructor(_readItems: () => TItem[], canCreateNew?: boolean, _getJsonConnectionsCallback?: () => DevExpress.Analytics.Internal.DxPromise<TItem[]>);
        deferredUpdateViewModel(): boolean;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseAvailableItemPage<TItem, TViewModel>>): void;
        createViewModel(): TViewModel;
        canNext(): boolean;
        canCreateNew: boolean;
        selectedItems: TItem[];
        operations: IChooseAvailableItemPageOperation[];
        selectedOperation: IChooseAvailableItemPageOperation;
        get _createNew(): boolean;
        initialize(state: any): any;
        _getSelectedItem(state?: any): TItem;
        onDblClick(): void;
        get createNewOperationText(): string;
        get existingOperationText(): string;
    }
    /// <reference types="jquery" />
    export class ChooseJsonConnectionPage<TViewModel extends IChooseAvailableItemPageViewModel = IChooseAvailableItemPageViewModel> extends ChooseAvailableItemPage<IConnectionStringDefinition, TViewModel> {
        commit(): JQuery.Promise<IJsonDataSourceWizardState, any, any>;
        _getSelectedItem(data: IJsonDataSourceWizardState): IConnectionStringDefinition;
        get createNewOperationText(): string;
        get existingOperationText(): string;
    }
    export function _registerChooseJsonConnectionPage(factory: PageFactory, wizardOptions: _DataSourceWizardOptions): void;
    /// <reference types="jquery" />
    /// <reference types="jquery" />
    export interface IChooseSchemaPageViewModel extends IViewModel {
        fieldListModel: DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
    }
    export abstract class ChooseJsonSchemaPageBase<TSource extends DevExpress.Analytics.Data.IDataSourceBase, TState, TViewModel extends IChooseSchemaPageViewModel = IChooseSchemaPageViewModel> extends WizardPageBase<TState, TState, TViewModel> {
        protected _requestWrapper: DevExpress.QueryBuilder.Utils.RequestWrapper;
        _rootItems: Array<DevExpress.Analytics.Utils.IDataMemberInfo & {
            data: DevExpress.Analytics.Data.JsonNode;
        }>;
        _fieldListItemsProvider: DevExpress.Analytics.Wizard.Internal.JsonTreeNodeItemsProvider;
        _fieldSelectedPath: string;
        protected _dataSource: TSource;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseJsonSchemaPageBase<TSource, TState, TViewModel>>): void;
        protected _clear(): void;
        protected _createRootNode(): DevExpress.Analytics.Internal.DxPromise<JsonNode>;
        protected _getSchemaToDataMemberInfo(root: DevExpress.Analytics.Data.JsonSchemaRootNode, path: DevExpress.Analytics.Utils.IPathRequest): DevExpress.Analytics.Data.JsonNode;
        private _createTreeNode;
        private _createLeafTreeNode;
        protected _updateFieldListProvider(): void;
        protected _resetSelectionRecursive(currentNode: DevExpress.Analytics.Data.JsonNode, selectedRootElement: DevExpress.Analytics.Data.JsonNode): void;
        protected _mapJsonSchema(jsonNode: DevExpress.Analytics.Data.JsonNode, path: DevExpress.Analytics.Utils.IPathRequest): DevExpress.Analytics.Data.JsonNode;
        protected _filterRootElementList(rootElementList: DevExpress.Analytics.Utils.IPathRequest[], jsonSchema: DevExpress.Analytics.Data.JsonSchemaRootNode): DevExpress.Analytics.Utils.IPathRequest[];
        canNext(): boolean;
        canFinish(): boolean;
        constructor(_requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper);
        dispose(): void;
        _rootElementTitle: string;
        _fieldListModel: DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
    }
    export interface IChooseJsonSchemaPageViewModel extends IChooseSchemaPageViewModel {
        rootElementTitle: string;
        rootElementList: DevExpress.Analytics.Utils.IPathRequest[];
        selectedRootElement: DevExpress.Analytics.Utils.IPathRequest;
        onSelectedRootElementChanged: (e: {
            value: DevExpress.Analytics.Utils.IPathRequest;
        }) => void;
    }
    export class ChooseJsonSchemaPage extends ChooseJsonSchemaPageBase<DevExpress.Analytics.Data.JsonDataSource, IJsonDataSourceWizardState, IChooseJsonSchemaPageViewModel> {
        private _allowObjectRootElements;
        private _callbacks?;
        private _cachedState;
        private _updatePage;
        constructor(requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper, _allowObjectRootElements?: boolean, _callbacks?: DevExpress.Analytics.Wizard.Internal.IJsonDataSourceWizardCallbacks);
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseJsonSchemaPage>): void;
        createViewModel(): IChooseJsonSchemaPageViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseJsonSchemaPage>): void;
        private _beginInternal;
        initialize(state: IJsonDataSourceWizardState): JQueryPromise<DevExpress.Analytics.Data.JsonSchemaRootNode>;
        protected _clear(): void;
        commit(): JQuery.Promise<IJsonDataSourceWizardState, any, any>;
        _rootElementList: DevExpress.Analytics.Utils.IPathRequest[];
        _selectedRootElement: DevExpress.Analytics.Utils.IPathRequest;
    }
    export function _registerChooseJsonSchemaPage(factory: PageFactory, requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper, callbacks?: DevExpress.Analytics.Wizard.Internal.IJsonDataSourceWizardCallbacks): void;
    export interface IJsonSourcePageSettingsViewModel extends IViewModel {
        grid: DevExpress.Analytics.Widgets.IObjectPropertiesViewModel;
        cssClass: unknown;
        validationGroup: {
            onInitialized: (args: any) => void;
            validate: () => any;
            onDisposing: (args: any) => void;
        };
        validationSummary: {
            onInitialized: (args: any) => void;
            onDisposing: (args: any) => void;
        };
        isValid: boolean;
    }
    export interface IJsonDataSourceJsonSourcePageSettings extends IJsonDataSourceJsonSourceValidatable, IRenderingModel<IJsonSourcePageSettingsViewModel> {
        isValid: boolean;
        reset(): void;
        setValue(dataSource: DevExpress.Analytics.Data.JsonDataSource): void;
        isEmpty(): boolean;
        applySettings(dataSource: DevExpress.Analytics.Data.JsonDataSource): void;
        cssClass?: unknown;
        grid?: DevExpress.Analytics.Widgets.IObjectPropertiesViewModel;
    }
    export interface IJsonDataSourceJsonSourceValidatable {
        validationGroup?: {
            onInitialized: (args: any) => void;
            validate: () => any;
            onDisposing: (args: any) => void;
        };
        validationSummary?: {
            onInitialized: (args: any) => void;
            onDisposing: (args: any) => void;
        };
        _validatorsReady?: boolean;
        _validate?: () => void;
    }
    export interface IJsonDataSourceType {
        id: string;
        value: IJsonDataSourceJsonSourcePageSettings;
        displayValue: string;
        localizationId: string;
    }
    type JsonSourceParametersProperty = "pathParameters" | "queryParameters" | "headers";
    export const parameterTypeToPropertyMap: {
        [key: string]: JsonSourceParametersProperty;
    };
    export {};
    /// <reference types="jquery" />
    interface IJsonSourceKindItem {
        id: string;
        displayValue: string;
        localizationId: string;
    }
    export interface IChooseJsonSourcePageViewModel extends IViewModel {
        jsonSourceTitle: string;
        jsonConnectionTitle: string;
        connectionNameValidationRules: Array<unknown>;
        connectionName: string;
        onConnectionNameChanged: (e: {
            value: string;
        }) => void;
        validationGroup: {
            onInitialized: (args: any) => void;
            onDisposing: (args: any) => void;
        };
        validationSummary: {
            onInitialized: (args: any) => void;
            onDisposing: (args: any) => void;
        };
        sources: Array<IJsonSourceKindItem>;
        selectedSourceId: string;
        onSelectedSourceChanged: (e: {
            value: string;
        }) => void;
        selectedSource: IJsonSourcePageSettingsViewModel;
        canNext: boolean;
    }
    export class ChooseJsonSourcePage extends WizardPageBase<IJsonDataSourceWizardState, IJsonDataSourceWizardState, IChooseJsonSourcePageViewModel> {
        private _requestWrapper;
        private _jsonStringSettings;
        private _jsonUriSetting;
        private __validationGroup;
        private __validationSummary;
        private _onValidationGroupInitialized;
        private _onValidationGroupDisposing;
        private _onValidationSummaryInitialized;
        private _onValidationSummaryDisposing;
        constructor(_requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper, itemsProvider?: DevExpress.Analytics.Utils.IItemsProvider, rootContext?: DevExpress.Analytics.Internal.DesignerRootModel);
        deferredUpdateViewModel(): boolean;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseJsonSourcePage>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseJsonSourcePage>): void;
        createViewModel(): IChooseJsonSourcePageViewModel;
        private _publishCanNext;
        private _getSourceId;
        private _getSourceById;
        canNext(): boolean;
        commit(): JQuery.Promise<IJsonDataSourceWizardState, any, any>;
        initialize(state: IJsonDataSourceWizardState): JQuery.Promise<any, any, any>;
        private _jsonSourceTitle;
        private _jsonConnectionTitle;
        private _connectionNameValidationRules;
        _connectionName: string;
        private _validationGroup;
        private _validationSummary;
        _sources: Array<IJsonDataSourceType>;
        _selectedSource: IJsonDataSourceJsonSourcePageSettings;
    }
    export function _registerChooseJsonSourcePage(factory: PageFactory, requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper, getItemsProviderCallback?: any, rootContext?: DevExpress.Analytics.Internal.DesignerRootModel): void;
    export {};
    /// <reference types="jquery" />
    export interface IConfigureObjectDataSourceParametersPageViewModel extends IViewModel {
        chooseObjectParameters: DevExpress.Analytics.Wizard.Internal.IChooseObjectParametersViewModel;
    }
    export class ConfigureObjectDataSourceParametersPage extends WizardPageBase<IObjectDataSourceWizardState, IObjectDataSourceWizardState, IConfigureObjectDataSourceParametersPageViewModel> {
        private _objectDataSource;
        _chooseObjectParameters: DevExpress.Analytics.Wizard.Internal.ChooseObjectMemberParameters;
        constructor(itemsProvider: DevExpress.Analytics.Utils.IItemsProvider, rootContext?: DevExpress.Analytics.Internal.DesignerRootModel);
        createViewModel(): IConfigureObjectDataSourceParametersPageViewModel;
        canNext(): boolean;
        canFinish(): boolean;
        commit(): JQuery.Promise<IObjectDataSourceWizardState, any, any>;
        initialize(state: IObjectDataSourceWizardState): JQuery.Promise<any, any, any>;
    }
    export function _registerConfigureObjectDataSourceParametersPage(factory: PageFactory, getItemsProviderCallback: () => DevExpress.Analytics.Utils.IItemsProvider, rootContext?: DevExpress.Analytics.Internal.DesignerRootModel): void;
    /// <reference types="jquery" />
    export interface IConfigureQueryParametersPageViewModel extends IViewModel {
        removeButtonTitle: string;
        parametersEditorOptions: DevExpress.Analytics.Widgets.Internal.IKoCollectionEditorOptions;
    }
    export class ConfigureQueryParametersPage extends WizardPageBase<ISqlDataSourceWizardState, ISqlDataSourceWizardState, IConfigureQueryParametersPageViewModel> {
        private parametersConverter;
        private _requestWrapper;
        private _sqlDataSourceWrapper;
        private _isParametersValid;
        constructor(parametersConverter: DevExpress.Analytics.Wizard.Internal.IParametersViewModelConverter, _requestWrapper: DevExpress.QueryBuilder.Utils.RequestWrapper, rootContext?: DevExpress.Analytics.Internal.DesignerRootModel);
        canNext(): boolean;
        canFinish(): boolean;
        getParameters(): any[];
        createViewModel(): IConfigureQueryParametersPageViewModel;
        initialize(data: ISqlDataSourceWizardState): JQuery.Promise<any, any, any>;
        commit(): JQuery.Promise<ISqlDataSourceWizardState, any, any>;
        removeButtonTitle: string;
        _parameters: any[];
        parametersEditorOptions: DevExpress.Analytics.Widgets.Internal.IKoCollectionEditorOptions;
        private _hideButtons;
    }
    export function _registerConfigureParametersPage(factory: PageFactory, requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper, parametersConverter?: DevExpress.Analytics.Wizard.Internal.IParametersViewModelConverter, rootContext?: DevExpress.Analytics.Internal.DesignerRootModel): void;
    /// <reference types="jquery" />
    /// <reference types="jquery" />
    export interface IConfigureQueryPageViewModel extends IViewModel {
        queryNameCaption: string;
        queryName: string;
        onQueryNameChanged: (e: {
            value: string;
        }) => void;
        placeholder: string;
        queryTypeItems: string[];
        selectedQueryType: string;
        onSelectedQueryTypeChanged: (e: {
            value: string;
        }) => void;
        localizeQueryType: (queryTypeString: string) => string;
        queryControl: DevExpress.Analytics.Wizard.Internal.ISqlQueryControlViewModel;
        runQueryBuilderBtnText: string;
        runQueryBuilder: () => void;
        popupQueryBuilder: DevExpress.Analytics.Wizard.Internal.IQueryBuilderPopupViewModel;
    }
    export class ConfigureQueryPage extends WizardPageBase<ISqlDataSourceWizardState, ISqlDataSourceWizardState, IConfigureQueryPageViewModel> {
        private _options;
        static QUERY_TEXT: string;
        static SP_TEXT: string;
        private _proceduresList;
        private _selectStatementControl;
        private _dataSourceWrapper;
        private _connection;
        private _dataSource;
        constructor(_options: _DataSourceWizardOptions);
        deferredUpdateViewModel(): boolean;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ConfigureQueryPage>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ConfigureQueryPage>): void;
        createViewModel(): IConfigureQueryPageViewModel;
        canNext(): boolean;
        canFinish(): boolean;
        runQueryBuilder(): void;
        localizeQueryType(queryTypeString: string): string;
        private _beginInternal;
        initialize(state: ISqlDataSourceWizardState): JQueryPromise<any>;
        commit(): JQuery.Promise<ISqlDataSourceWizardState, any, any>;
        queryNameCaption: string;
        queryControl: DevExpress.Analytics.Wizard.Internal.ISqlQueryControl;
        runQueryBuilderBtnText: string;
        private _placeholder;
        popupQueryBuilder: DevExpress.Analytics.Wizard.Internal.QueryBuilderPopup;
        queryName: string;
        queryTypeItems: string[];
        selectedQueryType: string;
        initialName: string;
    }
    export function _registerConfigureQueryPage(factory: PageFactory, dataSourceWizardOptions: _DataSourceWizardOptions): void;
    export interface IWizardEventArgs<Sender> {
        wizard: Sender;
    }
    export interface IWizardPageEventArgs<Sender> extends IWizardEventArgs<Sender> {
        page: IWizardPage;
        pageId: string;
    }
    export interface IBeforeWizardPageInitializeEventArgs<Sender> extends IWizardPageEventArgs<Sender>, IBeforeWizardInitializeEventArgs<Sender> {
    }
    export interface IBeforeWizardInitializeEventArgs<Sender> extends IWizardEventArgs<Sender> {
        state: any;
    }
    export interface IBeforeWizardFinishEventArgs {
        state: any;
        wizardModel?: any;
    }
    export interface IAfterWizardFinishEventArgs {
        state: any;
        wizardResult?: any;
    }
    export interface IWizardEvents<Sender> {
        "afterInitialize": IWizardEventArgs<Sender>;
        "beforeInitialize": IBeforeWizardInitializeEventArgs<Sender>;
        "beforeStart": IWizardEventArgs<Sender>;
        "beforePageInitialize": IBeforeWizardPageInitializeEventArgs<Sender>;
        "afterPageInitialize": IWizardPageEventArgs<Sender>;
        "beforeFinish": IBeforeWizardFinishEventArgs;
        "afterFinish": IAfterWizardFinishEventArgs;
    }
    export interface IWizardViewModel extends IViewModel {
        isVisible: boolean;
        onPopupHiding: () => void;
        isLoading: boolean;
        isLoadingSource: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        currentPage: _WrappedWizardPage;
    }
    export class BaseWizard<TViewModel extends IWizardViewModel = IWizardViewModel> extends BaseRenderingModel<TViewModel> {
        pageFactory: PageFactory;
        deferredUpdateViewModel(): boolean;
        stateManager: StateManager;
        iterator: PageIterator;
        events: DevExpress.Analytics.Utils.EventPropertyManager<this, IWizardEvents<this>>;
        private _finishCallback;
        protected _createLoadingState(page: IWizardPage): void;
        protected _createNextAction(page: IWizardPage): void;
        private _createPreviousAction;
        private _createFinishAction;
        private _loadingTimeout;
        private _currentActivateCount;
        protected _loadingState(active: boolean): void;
        protected _callBeforeFinishHandler(state: any, wizardModel?: any): void;
        protected _callAfterFinishHandler(state: any, result: any): void;
        onFinish(): void;
        constructor(pageFactory: PageFactory, finishCallback?: (model: IDataSourceWizardState) => DevExpress.Analytics.Internal.DxPromise<boolean>);
        createViewModel(): TViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<BaseWizard<TViewModel>>): void;
        initialize(state?: any, createIterator?: (pageFactory: PageFactory, stateManager: StateManager) => PageIterator): void;
        isFirstPage(): boolean;
        canNext(): boolean;
        canFinish(): boolean;
        _initPage(page: _WrappedWizardPage): DevExpress.Analytics.Internal.DxPromise<any>;
        start(): void;
        canRunWizard(): boolean;
        nextAction(): void;
        previousAction(): void;
        goToPage(pageId: string): void;
        finishAction(): void;
        isLoading: boolean;
        _currentPage: _WrappedWizardPage;
        isVisible: boolean;
    }
    export interface IPopupWizardViewModel extends IWizardViewModel {
        title: string;
        height: number | string;
        width: number | string;
        extendCssClass: string;
        titleTemplate: string;
        container: (element: HTMLElement) => HTMLElement;
        wizardPopupPosition: (element: HTMLElement) => {
            of: HTMLElement;
        };
        loadPanelViewModel: (element: HTMLElement, visible: boolean) => DevExpress.ui.dxLoadPanel.Properties;
        nextText: string;
        previousText: string;
        cancelText: string;
        finishText: string;
        next: () => void;
        previous: () => void;
        cancel: () => void;
        finish: () => void;
        nextDisabled: boolean;
        previousDisabled: boolean;
        finishDisabled: boolean;
    }
    export class PopupWizard<TViewModel extends IPopupWizardViewModel = IPopupWizardViewModel> extends BaseWizard<TViewModel> {
        static _getLoadPanelViewModel(element: HTMLElement, visible: boolean): DevExpress.ui.dxLoadPanel.Properties;
        constructor(pageFactory: any, finishCallback?: any);
        start(): void;
        createViewModel(): TViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<PopupWizard<TViewModel>>): void;
        cancelAction(): void;
        height: number | string;
        width: number | string;
        _extendCssClass: string;
        _container: (el: HTMLElement) => HTMLElement;
        itemsProvider: DevExpress.Analytics.Utils.IItemsProvider;
        _nextDisabled: boolean;
        _previousDisabled: boolean;
        _finishDisabled: boolean;
        private _refreshButtons;
        _wizardPopupPosition(element: HTMLElement): {
            of: HTMLElement;
        };
        _titleTemplate: string;
        title: string;
    }
    /// <reference types="jquery" />
    export class ChooseMongoDBDataConnectionPage extends ChooseAvailableItemPage {
        private _connection;
        commit(): JQuery.Promise<IMongoDBDataSourceWizardState, any, any>;
        initialize(state: IMongoDBDataSourceWizardState): any;
        _getSelectedItem(state: IMongoDBDataSourceWizardState): IConnectionStringDefinition;
    }
    export function _registerChooseMongoDBDataConnectionPage(factory: PageFactory, wizardOptions: _DataSourceWizardOptions): void;
    /// <reference types="jquery" />
    export interface IMongoDBFilterCellViewModel {
        value: string;
        onValueChanged: (e: {
            value: string;
        }) => void;
        disabled: boolean;
        buttonAction: () => void;
    }
    export interface IChooseMongoDBCollectionPageViewModel extends IViewModel {
        addCollection: () => void;
        addQueryDisabled: boolean;
        collectionsGrid: DevExpress.ui.dxDataGrid.Properties;
        filterEditorVisible: boolean;
        filterEditorVisibleSource: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        filterEditorOptions: DevExpress.Analytics.Widgets.FilterStringOptions;
        fieldListProvider: DevExpress.Analytics.Internal.FieldListProvider;
    }
    export class ChooseMongoDBCollectionPage extends WizardPageBase<IMongoDBDataSourceWizardState, IMongoDBDataSourceWizardState, IChooseMongoDBCollectionPageViewModel> {
        private _requestWrapper;
        private _connectionJson;
        private _dataSource;
        private _editedQuery;
        private _grid;
        private _getDatabases;
        private _getCollections;
        private _isCollectionValid;
        private _setCollections;
        private _revalidate;
        private _aliasValidationCallback;
        private _createFilterCell;
        constructor(_requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper, rtl?: boolean);
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseMongoDBCollectionPage>): void;
        createViewModel(): IChooseMongoDBCollectionPageViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseMongoDBCollectionPage>): void;
        deferredUpdateViewModel(): boolean;
        _addCollection(): void;
        commit(): JQuery.Promise<IMongoDBDataSourceWizardState, any, any>;
        canNext(): boolean;
        initialize(state: IMongoDBDataSourceWizardState): JQuery.Promise<any, any, any>;
        _availableCollections: DevExpress.QueryBuilder.Utils.IMongoDBDataBaseDescription[];
        _collections: DevExpress.Analytics.Data.IMongoDBCollection[];
        _collectionsGrid: DevExpress.ui.dxDataGrid.Properties;
        _addQueryDisabled: boolean;
        _filterEditorVisible: boolean;
        _filterEditorOptions: DevExpress.Analytics.Widgets.FilterStringOptions;
        _fieldListProvider: DevExpress.Analytics.Internal.FieldListProvider;
    }
    export function _registerChooseMongoDBCollectionPage(factory: PageFactory, requestWrapper: DevExpress.QueryBuilder.Utils.RequestWrapper, rtl: boolean): void;
    /// <reference types="jquery" />
    export interface IChooseMongoDBSchemaPageViewModel extends IChooseSchemaPageViewModel {
        querySelectBoxTitle: string;
        availableQueries: string[];
        selectedQueryName: string;
        onSelectedQueryNameChanged: (e: {
            value: string;
        }) => void;
        isLoading: boolean;
    }
    export class ChooseMongoDBSchemaPage extends ChooseJsonSchemaPageBase<DevExpress.Analytics.Data.MongoDBDataSource, IMongoDBDataSourceWizardState, IChooseMongoDBSchemaPageViewModel> {
        private _connectionJson;
        private get _queries();
        private _getQuaryByName;
        private _getRootNode;
        private _updateSchema;
        private _mapQuerySchema;
        private _updateQueries;
        private _updateAvailableQueries;
        protected _createRootNode(): JQuery.Promise<any, any, any>;
        constructor(requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper);
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseMongoDBSchemaPage>): void;
        createViewModel(): IChooseMongoDBSchemaPageViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseMongoDBSchemaPage>): void;
        initialize(state: IMongoDBDataSourceWizardState): JQuery.Promise<any, any, any>;
        commit(): JQuery.Promise<IMongoDBDataSourceWizardState, any, any>;
        _querySelectBoxTitle: string;
        _availableQueries: string[];
        _selectedQueryName: string;
        _selectedQuery: DevExpress.Analytics.Data.MongoDBQuery;
        _isLoading: boolean;
    }
    export function _registerChooseMongoDBSchemaPage(factory: PageFactory, requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper): void;
    export class _DataSourceWizardOptionsBase<T extends DevExpress.Analytics.Wizard.Internal.IDataSourceWizardCallbacks> {
        get jsonDataSourceAvailable(): boolean;
        get mongoDBDataSourceAvailable(): boolean;
        get sqlDataSourceAvailable(): boolean;
        get objectDataSourceAvailable(): boolean;
        get canCreateDataSource(): boolean;
        get canRunWizard(): boolean;
        get federationDataSourceAvailable(): boolean;
        connectionStrings: IDataSourceWizardConnectionStrings;
        callbacks: T;
        rtl: boolean;
        designerModel: DevExpress.Analytics.Internal.DesignerRootModel;
        requestWrapper: DevExpress.QueryBuilder.Utils.RequestWrapper;
        disableCustomSql: boolean;
        wizardSettings: IDataSourceWizardSettings;
        queryName: string;
        allowCreateNewJsonConnection: boolean;
        dataSources: () => DevExpress.Analytics.Internal.IDataSourceInfo[];
        usedDataSources?: () => DevExpress.Analytics.Internal.IDataSourceInfo[];
        predefinedDataSources: () => DevExpress.Analytics.Internal.IDataSourceInfo[];
        getSqlConnectionStrings?: () => DevExpress.Analytics.Internal.DxPromise<IConnectionStringDefinition[]>;
        getJsonConnectionStrings?: () => DevExpress.Analytics.Internal.DxPromise<IConnectionStringDefinition[]>;
        getMongoDBConnectionStrings?: () => DevExpress.Analytics.Internal.DxPromise<IConnectionStringDefinition[]>;
    }
    export class _DataSourceWizardOptions extends _DataSourceWizardOptionsBase<DevExpress.Analytics.Wizard.Internal.IDataSourceWizardCallbacks> {
    }
    export interface IDataSourceWizardSettings {
        enableJsonDataSource?: boolean;
        enableMongoDBDataSource?: boolean;
        enableSqlDataSource?: boolean;
        enableObjectDataSource?: boolean;
        enableFederationDataSource?: boolean;
    }
    export class DataSourceWizardSettings implements IDataSourceWizardSettings {
        createDefault(settings?: IDataSourceWizardSettings): IDataSourceWizardSettings;
        enableJsonDataSource?: boolean;
        enableMongoDBDataSource?: boolean;
        enableSqlDataSource?: boolean;
        enableObjectDataSource?: boolean;
        enableFederationDataSource?: boolean;
    }
    export interface IRetrieveQuerySqlCallback {
        (query: DevExpress.Analytics.Data.TableQuery, isInProcess: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>): DevExpress.Analytics.Internal.DxPromise<ISelectStatementResponse>;
    }
    export class DataSourceWizardPageIterator extends PageIterator<IDataSourceWizardState> {
        private _dataSourceWizardOptions;
        constructor(pageFactory: PageFactory, stateManager: StateManager, _dataSourceWizardOptions: _DataSourceWizardOptions);
        getNextPageId(pageId: string): string;
    }
    export class DataSourceWizard extends PopupWizard {
        private _wizardOptions;
        constructor(pageFactory: PageFactory, _wizardOptions: _DataSourceWizardOptions);
        initialize(state: IDataSourceWizardState, createIterator?: (pageFactory: PageFactory, stateManager: StateManager) => PageIterator): void;
        canRunWizard(): boolean;
        _extendCssClass: string;
        title: string;
    }
    export function _registerDataSourceWizardPages(factory: PageFactory, dataSourceWizardOptions: _DataSourceWizardOptions): PageFactory;
    export function _createDataSourceWizard(factory: PageFactory, dataSourceWizardOptions: _DataSourceWizardOptions): DataSourceWizard;
    /// <reference types="jquery" />
    export class ChooseAvailableDataSourcePage extends ChooseAvailableItemPage<DevExpress.Analytics.Internal.IDataSourceInfo> {
        commit(): JQuery.Promise<IDataSourceWizardState, any, any>;
        _getSelectedItem(state: IDataSourceWizardState): DevExpress.Analytics.Internal.IDataSourceInfo;
        canNext(): boolean;
        canFinish(): boolean;
    }
    export function _registerChooseAvailableDataSourcePage(factory: PageFactory, wizardOptions: _DataSourceWizardOptions): void;
    export interface IFullscreenWizardPageMetadata<T extends IWizardPage> extends IWizardPageMetadata<T> {
        navigationPanelText?: string;
    }
    export class FullscreenWizardPageFactory extends PageFactory {
        registerMetadata<T extends IWizardPage>(pageId: string, metadata: IFullscreenWizardPageMetadata<T>): void;
        getMetadata(key: string): IFullscreenWizardPageMetadata<IWizardPage>;
        metadata: {
            [key: string]: IFullscreenWizardPageMetadata<IWizardPage>;
        };
    }
    /// <reference types="jquery" />
    interface IObjectDataSourceSection {
        position: DevExpress.Analytics.Wizard.Internal.IWizardPageStyle;
        data: unknown;
        template: string;
        description: string;
        disabledText?: string;
        disabled: () => boolean;
    }
    export interface ISpecifyObjectDataSourceSettingsPageViewModel extends IViewModel {
        sections: IObjectDataSourceSection[];
        showDescription: (index: number, text: string) => string;
    }
    export class SpecifyObjectDataSourceSettingsPage extends WizardPageBase<IDataSourceWizardState, IObjectDataSourceWizardState, ISpecifyObjectDataSourceSettingsPageViewModel> {
        private _dataSourceWizardOptions;
        private _sections;
        private _objectDataSource;
        private _provider;
        private _chooseObjectType;
        private _chooseObjectDataMember;
        private _chooseObjectParameters;
        private _context;
        private _initSections;
        constructor(_dataSourceWizardOptions: _MultiQueryDataSourceWizardOptions);
        createViewModel(): ISpecifyObjectDataSourceSettingsPageViewModel;
        canNext(): boolean;
        canFinish(): boolean;
        commit(): JQuery.Promise<IObjectDataSourceWizardState, any, any>;
        initialize(state: IDataSourceWizardState): JQuery.Promise<any, any, any>;
    }
    export function _registerSpecifyObjectDataSourceSettingsPage(factory: FullscreenWizardPageFactory, dataSourceWizardOptions: _MultiQueryDataSourceWizardOptions): void;
    export {};
    /// <reference types="jquery" />
    export interface IMasterDetailRelationshipsPageViewModel extends IViewModel {
        relationsEditor: DevExpress.QueryBuilder.Widgets.Internal.IMasterDetailEditorViewModel;
    }
    export class MasterDetailRelationshipsPageBase<TState = any, TResult = any, TViewModel extends IMasterDetailRelationshipsPageViewModel = IMasterDetailRelationshipsPageViewModel> extends WizardPageBase<TState, TResult, TViewModel> {
        private _getResultSchema;
        deferredUpdateViewModel(): boolean;
        private _getResultSet;
        protected _resultSet: DevExpress.Analytics.Data.ResultSet;
        _releaseRelationsChanged: () => void;
        _relations: DevExpress.Analytics.Data.MasterDetailRelation[];
        protected _dataSource(): DevExpress.Analytics.Data.IDataSourceBase;
        protected _restoreDataSource(state: TState): void;
        protected _updateRelations(): void;
        constructor(_getResultSchema: (dataSource: DevExpress.Analytics.Data.IDataSourceBase, queryName?: string, relationsEditing?: boolean) => DevExpress.Analytics.Internal.DxPromise<IRebuildSchemaResponse>);
        createViewModel(): TViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<MasterDetailRelationshipsPageBase<TState, TResult, TViewModel>>): void;
        canNext(): boolean;
        canFinish(): boolean;
        initialize(state: TState): JQuery.Promise<DevExpress.Analytics.Data.ResultSet, any, any>;
        dispose(): void;
        _customResetOptions: () => any;
        _relationsEditor: DevExpress.QueryBuilder.Widgets.Internal.MasterDetailEditor;
    }
    /// <reference types="jquery" />
    export class FederatedMasterDetailRelationshipsPage extends MasterDetailRelationshipsPageBase<IFederationDataSourceWizardState, IFederationDataSourceWizardState> {
        private _options;
        private _federationDataSource;
        protected _restoreDataSource(state: IFederationDataSourceWizardState): void;
        protected _dataSource(): DevExpress.Analytics.Data.IDataSourceBase;
        constructor(federationDataSourceResultSchema: (dataSource: DevExpress.Analytics.Data.FederationDataSource) => DevExpress.Analytics.Internal.DxPromise<{
            resultSchemaJSON: string;
        }>, _options: _MultiQueryDataSourceWizardOptions);
        commit(): JQuery.Promise<IFederationDataSourceWizardState, any, any>;
    }
    export function _registerFederatedMasterDetailRelationshipsPage(factory: PageFactory, federationDataSourceResultSchema: (dataSource: DevExpress.Analytics.Data.FederationDataSource) => DevExpress.Analytics.Internal.DxPromise<{
        resultSchemaJSON: string;
    }>, wizardOptions: _MultiQueryDataSourceWizardOptions): void;
    /// <reference types="jquery" />
    export interface IFederatedQueryConfigurePageViewModel extends IViewModel {
        fieldListModel: DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
        fieldListController: DevExpress.Analytics.Widgets.Internal.ITreeListController;
        scrollViewHeight: string;
        queriesPopupHelper: DevExpress.QueryBuilder.Widgets.Internal.FederatedQueriesHelper;
    }
    export class FederatedQueryConfigurePage extends WizardPageBase<IFederationDataSourceWizardState, IFederationDataSourceWizardState, IFederatedQueryConfigurePageViewModel> {
        private _options;
        deferredUpdateViewModel(): boolean;
        private itemsProvider;
        private _setQueryChecked;
        private _wrapFieldListCallback;
        constructor(_options: _MultiQueryDataSourceWizardOptions);
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FederatedQueryConfigurePage>): void;
        createViewModel(): IFederatedQueryConfigurePageViewModel;
        canNext(): boolean;
        canFinish(): boolean;
        _createTreeListFactory(): DevExpress.Analytics.Wizard.Internal.MultiQueryTreeListItemFactory;
        commit(): JQuery.Promise<IFederationDataSourceWizardState, any, any>;
        initialize(state: ISqlDataSourceWizardState): JQuery.Promise<DevExpress.QueryBuilder.Utils.ISqlQueryViewModel, any, any>;
        _queriesPopupHelper: DevExpress.QueryBuilder.Widgets.Internal.FederatedQueriesHelper;
        _fieldListProvider: DevExpress.Analytics.Internal.FieldListProvider;
        _getItemsAfterCheck: (node: DevExpress.Analytics.Wizard.Internal.TreeNode) => any;
        _dataSources: DevExpress.Analytics.Internal.IDataSourceInfo[];
        _customQueries: DevExpress.QueryBuilder.Utils.IFederationQuery[];
        _selectedPath: string;
        _fieldListModel: DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
        _dataSource: DevExpress.Analytics.Data.FederationDataSource;
        _scrollViewHeight: string;
        get _fieldListController(): DevExpress.Analytics.Widgets.Internal.ITreeListController;
        _customizeDBSchemaTreeListActions: (item: DevExpress.Analytics.Utils.IDataMemberInfo, actions: DevExpress.Analytics.Utils.IAction[]) => void;
    }
    export function _registerFederatedQueryConfigurePage(factory: PageFactory, wizardOptions: _MultiQueryDataSourceWizardOptions): void;
    /// <reference types="jquery" />
    export class ConfigureMasterDetailRelationshipsPage extends MasterDetailRelationshipsPageBase<ISqlDataSourceWizardState, ISqlDataSourceWizardState> {
        private _sqlDataSourceWrapper;
        protected _restoreDataSource(state: ISqlDataSourceWizardState): void;
        protected _dataSource(): DevExpress.Analytics.Data.IDataSourceBase;
        commit(): JQuery.Promise<ISqlDataSourceWizardState, any, any>;
    }
    export function _registerConfigureMasterDetailRelationshipsPage(factory: PageFactory, sqlDataSourceResultSchema: (dataSource: DevExpress.Analytics.Data.SqlDataSource, queryName?: string, relationsEditing?: boolean) => DevExpress.Analytics.Internal.DxPromise<IRebuildSchemaResponse>): void;
    export const AutoQueryPreload: DevExpress.Analytics.Internal.IGlobalSubscribableValue<boolean>;
    /// <reference types="jquery" />
    export interface ISelectStatementPopupViewModel extends IViewModel {
        isVisible: boolean;
        onHidden: () => void;
        data: string;
        onDataChanged: (e: {
            value: string;
        }) => void;
        dataSource: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>;
        title: string;
        okButtonText: string;
        okButtonHandler: () => void;
        aceOptions: unknown;
        aceAvailable: boolean;
        additionalOptions: unknown;
        languageHelper: unknown;
        closest: (element: HTMLElement, parentSelector: string) => HTMLElement;
    }
    export interface IMultiQueryConfigurePageViewModel extends IViewModel {
        fieldListModel: DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
        fieldListController: DevExpress.Analytics.Widgets.Internal.ITreeListController;
        scrollViewHeight: string;
        disableCustomSql: boolean;
        isDataLoading: boolean;
        connectionName: string;
        loadPanelViewModel: (element: HTMLElement, visible: boolean) => DevExpress.ui.dxLoadPanel.Properties;
        selectStatementPopup: ISelectStatementPopupViewModel;
        popupQueryBuilder: DevExpress.Analytics.Wizard.Internal.IQueryBuilderPopupViewModel;
    }
    export class MultiQueryConfigurePage extends WizardPageBase<ISqlDataSourceWizardState, ISqlDataSourceWizardState, IMultiQueryConfigurePageViewModel> {
        private _options;
        deferredUpdateViewModel(): boolean;
        private _callbacks;
        private _checkedQueries;
        private _sqlTextProvider;
        private _queryEditIndex;
        private _releaseRequests;
        private _sqlDataSourceWrapper;
        private _dataSource;
        private _dataConnection;
        private _addQueryAlgorithm;
        private _addQueryFromTables;
        private _addQueryFromStoredProcedures;
        private _addQueryFromCustomQueries;
        private checkChangedWhileLoading;
        private notifyCheckChanged;
        private _getItemsPromise;
        private _resetDataSourceResult;
        private _setQueryCore;
        static _pushQuery(newQuery: DevExpress.QueryBuilder.Utils.ISqlQueryViewModel, node: DevExpress.Analytics.Wizard.Internal.TreeLeafNode, queries: DevExpress.QueryBuilder.Utils.ISqlQueryViewModel[]): void;
        static _removeQuery(queries: DevExpress.QueryBuilder.Utils.ISqlQueryViewModel[], node: any): void;
        constructor(_options: _MultiQueryDataSourceWizardOptions);
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<MultiQueryConfigurePage>): void;
        private republishFieldList;
        createViewModel(): IMultiQueryConfigurePageViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<MultiQueryConfigurePage>): void;
        canNext(): boolean;
        canFinish(): boolean;
        _showStatementPopup: (query: DevExpress.Analytics.Data.CustomSqlQuery) => void;
        _AddQueryWithBuilder(): void;
        _runQueryBuilder(): void;
        _setTableQuery(query: DevExpress.Analytics.Data.TableQuery, isInProcess?: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>): DevExpress.Analytics.Internal.DxPromise<ISelectStatementResponse>;
        _setCustomSqlQuery(query: DevExpress.Analytics.Data.CustomSqlQuery): void;
        _createTreeListFactory(): DevExpress.Analytics.Wizard.Internal.MultiQueryTreeListItemFactory;
        _showQbCallBack: (name?: any, isCustomQuery?: boolean) => void;
        commit(): JQuery.Promise<ISqlDataSourceWizardState, any, any>;
        initialize(state: ISqlDataSourceWizardState): JQuery.Promise<DevExpress.QueryBuilder.Utils.ISqlQueryViewModel, any, any>;
        _customResetOptions: () => any;
        disableCustomSql: boolean;
        _scrollViewHeight: string;
        _getItemsAfterCheck: (node: DevExpress.Analytics.Wizard.Internal.TreeNode) => any;
        _selectedPath: string;
        _itemsProvider: DevExpress.Analytics.Wizard.Internal.DBSchemaItemsProvider;
        _customQueries: DevExpress.QueryBuilder.Utils.ISqlQueryViewModel[];
        _fieldListModel: DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
        _isDataLoading: boolean;
        _connectionName: string;
        get _fieldListController(): DevExpress.Analytics.Widgets.Internal.ITreeListController;
        _popupQueryBuilder: DevExpress.Analytics.Wizard.Internal.QueryBuilderPopup;
        _selectStatementPopup: DevExpress.Analytics.Wizard.Internal.SelectStatementPopup;
        _customizeDBSchemaTreeListActions: (item: DevExpress.Analytics.Utils.IDataMemberInfo, actions: DevExpress.Analytics.Utils.IAction[]) => void;
        _hasParametersToEdit: () => boolean;
    }
    export function _registerMultiQueryConfigurePage(factory: PageFactory, wizardOptions: _MultiQueryDataSourceWizardOptions): void;
    /// <reference types="jquery" />
    export function _canEditQueryParameters(query: DevExpress.QueryBuilder.Utils.ISqlQueryViewModel, customQueries: DevExpress.QueryBuilder.Utils.ISqlQueryViewModel[]): boolean;
    export interface IMultiQueryConfigureParametersPageViewModel extends IViewModel {
        fieldListModel: DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
        scrollViewHeight: string;
    }
    export class MultiQueryConfigureParametersPage extends WizardPageBase<ISqlDataSourceWizardState, ISqlDataSourceWizardState, IMultiQueryConfigureParametersPageViewModel> {
        private parametersConverter;
        private _requestWrapper;
        private _sqlDataSourceWrapper;
        private _isParametersValid;
        private _createNewParameter;
        canNext(): boolean;
        canFinish(): boolean;
        constructor(parametersConverter: DevExpress.Analytics.Wizard.Internal.IParametersViewModelConverter, _requestWrapper: DevExpress.QueryBuilder.Utils.RequestWrapper, rootContext?: DevExpress.Analytics.Internal.DesignerRootModel);
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<MultiQueryConfigureParametersPage>): void;
        createViewModel(): IMultiQueryConfigureParametersPageViewModel;
        _getParameters(): any;
        initialize(state: ISqlDataSourceWizardState): JQuery.Promise<any, any, any>;
        commit(): JQuery.Promise<ISqlDataSourceWizardState, any, any>;
        _scrollViewHeight: string;
        _rootItems: DevExpress.Analytics.Wizard.Internal.ParametersTreeListRootItem[];
        _selectedPath: string;
        _fieldListModel: DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
    }
    export function _registerMultiQueryConfigureParametersPage(factory: PageFactory, requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper, parametersConverter?: DevExpress.Analytics.Wizard.Internal.IParametersViewModelConverter, rootContext?: DevExpress.Analytics.Internal.DesignerRootModel): void;
    /// <reference types="jquery" />
    export interface IChooseObjectDataSourceDataMembersPageViewModel extends IViewModel {
        chooseObjectDataMember: DevExpress.Analytics.Wizard.Internal.IChooseObjectDataMembersViewModel;
    }
    export class ChooseObjectDataSourceDataMembersPage extends WizardPageBase<IObjectDataSourceWizardState, IObjectDataSourceWizardState, IChooseObjectDataSourceDataMembersPageViewModel> {
        private _requestWrapper;
        constructor(_requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper);
        createViewModel(): IChooseObjectDataSourceDataMembersPageViewModel;
        private _objectDataSource;
        private _type;
        private _ctor;
        _chooseObjectDataMember: DevExpress.Analytics.Wizard.Internal.ChooseObjectDataMembers;
        initialize(state: IObjectDataSourceWizardState): JQuery.Promise<any, any, any>;
        canNext(): boolean;
        canFinish(): boolean;
        commit(): JQuery.Promise<IObjectDataSourceWizardState, any, any>;
        private get _selectedDataMember();
        private get _needParametersPage();
    }
    export function _registerChooseObjectDataSourceDataMembersPage(factory: FullscreenWizardPageFactory, dataSourceWizardOptions: _DataSourceWizardOptions): void;
    /// <reference types="jquery" />
    export interface IChooseObjectDataSourceTypesPageViewModel extends IViewModel {
        chooseObjectType: DevExpress.Analytics.Wizard.Internal.IChooseObjectTypesViewModel;
    }
    export class ChooseObjectDataSourceTypesPage extends WizardPageBase<IObjectDataSourceWizardState, IObjectDataSourceWizardState, IChooseObjectDataSourceTypesPageViewModel> {
        private _requestWrapper;
        constructor(_requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper);
        createViewModel(): IChooseObjectDataSourceTypesPageViewModel;
        private _objectDataSource;
        private _provider;
        _chooseObjectType: DevExpress.Analytics.Wizard.Internal.ChooseObjectTypes;
        canNext(): boolean;
        canFinish(): boolean;
        commit(): JQuery.Promise<IObjectDataSourceWizardState, any, any>;
        initialize(state: IObjectDataSourceWizardState): JQuery.Promise<any, any, any>;
        private get _selectedTypeName();
    }
    export function _registerChooseObjectDataSourceTypesPage(factory: FullscreenWizardPageFactory, dataSourceWizardOptions: _DataSourceWizardOptions): void;
    export class _MultiQueryDataSourceWizardOptions extends _DataSourceWizardOptionsBase<DevExpress.Analytics.Wizard.Internal.IMultiQueryDataSourceWizardCallbacks> {
    }
    export class MultiQueryDataSourceWizard extends PopupWizard {
        private _wizardOptions;
        constructor(pageFactory: PageFactory, _wizardOptions: _MultiQueryDataSourceWizardOptions);
        canRunWizard(): boolean;
        initialize(state: IDataSourceWizardState, createIterator?: (pageFactory: PageFactory, stateManager: StateManager) => PageIterator): void;
        title: string;
        _extendCssClass: string;
    }
    export class MultiQueryDataSourceWizardPageIterator<T extends IDataSourceWizardState = IDataSourceWizardState> extends PageIterator<T> {
        private _wizardOptions;
        constructor(pagesFactory: PageFactory, stateManager: StateManager, _wizardOptions: _MultiQueryDataSourceWizardOptions);
        getNextPageId(pageId?: string): string;
    }
    export function _registerMultiQueryDataSourcePages(factory: PageFactory, dataSourceWizardOptions: _MultiQueryDataSourceWizardOptions): PageFactory;
    export function _createMultiQueryDataSourceWizard(factory: PageFactory, dataSourceWizardOptions: _MultiQueryDataSourceWizardOptions): MultiQueryDataSourceWizard;
    export interface IWizardNavigationStep {
        pageIds: string[];
        currentPageId: string;
        clickAction: () => void;
        text: string;
        stepIndex: number;
        isActive: boolean;
        disabled: boolean;
        visible: boolean;
    }
    export interface IWizardNavigationStepViewModel {
        text: string;
        clickAction: () => void;
        isActive: boolean;
        disabled: boolean;
        visible: boolean;
    }
    export interface IWizardNavigationPanelViewModel extends IViewModel {
        isVisible: boolean;
        steps: IWizardNavigationStepViewModel[];
    }
    export class WizardNavigationPanel extends BaseRenderingModel<IWizardNavigationPanelViewModel> {
        private _wizard;
        deferredUpdateViewModel(): boolean;
        constructor(_wizard: FullscreenWizard);
        setCurrentPage(newPage: _WrappedWizardPage): void;
        resetAll(): void;
        _currentStep(pageId: string): IWizardNavigationStep;
        _reset(pageId: string): void;
        _resetNextPages(pageId: string): void;
        _setStepVisible(currentPageIndex: number): void;
        private _refresh;
        private _publishSteps;
        createViewModel(): IWizardNavigationPanelViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<WizardNavigationPanel>): void;
        isVisible: boolean;
        _steps: Array<IWizardNavigationStep>;
        private _stepViewModels;
    }
    export interface IWizardPageSectionMetadata<T extends IWizardPage> extends IWizardPageMetadata<T> {
        position?: number;
        disabledText?: string;
        recreate?: boolean;
        onChange?: () => void;
        required?: boolean;
    }
    /// <reference types="jquery" />
    export interface IBeforeWizardSectionInitializeEventArgs<Sender> extends IWizardSectionEventArgs<Sender> {
        state: any;
    }
    export interface IWizardSectionEventArgs<Sender> {
        section: IWizardPage;
        sectionId: string;
        page: Sender;
    }
    export interface IWizardFullscreenPageEvents<Sender> {
        "beforeSectionInitialize": IBeforeWizardSectionInitializeEventArgs<Sender>;
        "afterSectionInitialize": IWizardSectionEventArgs<Sender>;
    }
    export interface IWizardPageSectionViewModel {
        pageId: string;
        template: string;
        pageViewModel: unknown;
        disabled: boolean;
        description: string;
        showDescription: boolean;
        disabledText: string;
        style: DevExpress.Analytics.Wizard.Internal.IWizardPageStyle;
    }
    export interface IFullscreenWizardPageViewModel extends IViewModel {
        sections: IWizardPageSectionViewModel[];
        className: string;
        parentMarginOffset: number;
    }
    export class FullscreenWizardPage<TState = any, TResult = any, TViewModel extends DevExpress.Analytics.Serializer.Native.IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel> extends WizardPageBase<TState, TResult, TViewModel> {
        deferredUpdateViewModel(): boolean;
        dispose(): void;
        private _patchOnChange;
        private _getPageStyle;
        private _sectionsToUnregister;
        private _sectionsToRegister;
        private _sectionPositions;
        private _applyCustomizations;
        protected _setSectionPosition(pageId: string, position?: DevExpress.Analytics.Wizard.Internal.WizardSectionPosition): void;
        constructor();
        registerSections(): void;
        canNext(): boolean;
        private _sectionCondition;
        private _releaseSections;
        private _releaseSectionActions;
        private _followSections;
        private _sectionValues;
        private _refreshSections;
        createViewModel(): TViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FullscreenWizardPage<TState, TResult, TViewModel>>): void;
        canFinish(): boolean;
        setSectionPosition(sectionId: string, position?: DevExpress.Analytics.Wizard.Internal.WizardSectionPosition): void;
        registerSection(sectionId: string, metadata: IWizardPageMetadata<IWizardPage>): void;
        unregisterSection(sectionId: string): void;
        _loadPanelViewModel(element: any, isLoading: any): {};
        getNextSectionId(sectionId: string): any;
        initialize(state: TState, stateChanged?: boolean): JQuery.Promise<void, any, any>;
        _beforeStart(): void;
        commit(): JQuery.Promise<any, any, any>;
        _getPageDescription(index: number, page: DevExpress.Analytics.Wizard.Internal.WizardPageSection): string;
        _showPageDescription(page?: DevExpress.Analytics.Wizard.Internal.WizardPageSection): boolean;
        _defaultMargin: number;
        _parentMarginOffset: number;
        _className: string;
        _sectionList: DevExpress.Analytics.Wizard.Internal.WizardPageSection[];
        _sections: IWizardPageSectionViewModel[];
        _pageCss: {
            [key: string]: DevExpress.Analytics.Wizard.Internal.IWizardPageStyle;
        };
        _factory: DevExpress.Analytics.Wizard.Internal.WizardPageSectionFactory;
        _stateManager: StateManager;
        _sectionsProcessor: DevExpress.Analytics.Wizard.Internal.WizardPageProcessor;
        events: DevExpress.Analytics.Utils.EventPropertyManager<this, IWizardFullscreenPageEvents<this>>;
    }
    export interface IFullscreenWizardViewModel extends IPopupWizardViewModel {
        navigationPanel: IWizardNavigationPanelViewModel;
        description: string;
        pageDescription: string;
    }
    export class FullscreenWizard extends PopupWizard<IFullscreenWizardViewModel> {
        private _onCloseCallback;
        constructor(pageFactory: FullscreenWizardPageFactory, finishCallback?: any);
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FullscreenWizard>): void;
        _onClose(callback: any): void;
        onFinish(): void;
        _initPage(page: _WrappedWizardPage): DevExpress.Analytics.Internal.DxPromise<any>;
        _onResetPage(page: _WrappedWizardPage): void;
        start(finishCallback?: (model: any) => DevExpress.Analytics.Internal.DxPromise<boolean>): void;
        createViewModel(): IFullscreenWizardViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FullscreenWizard>): void;
        _getPageDescription(): string;
        _description(): string;
        navigationPanel: WizardNavigationPanel;
        _pageDescription: string;
        _steps: FullscreenWizardPage[];
        _extendCssClass: string;
        pageFactory: FullscreenWizardPageFactory;
    }
    export class SelectDataSourcePage extends FullscreenWizardPage {
        private wizardOptions;
        private dataSources;
        constructor(wizardOptions: _DataSourceWizardOptions, dataSources: DevExpress.Analytics.Internal.IDataSourceInfo[]);
        registerSections(): void;
        showPredefinedDataSourceSection(): boolean;
        showChooseDataSourceTypeSection(): boolean;
        getNextSectionId(sectionId: string): string;
        disabledSectionText: string;
    }
    export function _registerSelectDataSourcePage(factory: FullscreenWizardPageFactory, wizardOptions: _DataSourceWizardOptions): void;
    export class SpecifyFederationDataSourceSettingsPage extends FullscreenWizardPage {
        protected _dataSourceWizardOptions: _MultiQueryDataSourceWizardOptions;
        constructor(_dataSourceWizardOptions: _MultiQueryDataSourceWizardOptions);
        getNextSectionId(sectionId: string): string;
        _showPageDescription(): boolean;
        registerSections(): void;
    }
    export function _registerSpecifyFederationDataSourceSettingsPage(factory: FullscreenWizardPageFactory, dataSourceWizardOptions: _MultiQueryDataSourceWizardOptions): void;
    /// <reference types="jquery" />
    export interface ISpecifyJsonConnectionPageViewModel extends IChooseAvailableItemPageViewModel {
        specifySourceViewModel: IChooseJsonSourcePageViewModel;
    }
    export class SpecifyJsonConnectionPage extends ChooseJsonConnectionPage<ISpecifyJsonConnectionPageViewModel> {
        private _requestWrapper;
        constructor(connections: any, allowCreateNewJsonConnection: any, itemsProvider?: DevExpress.Analytics.Utils.IItemsProvider, _requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper, _getJsonConnectionsCallback?: () => DevExpress.Analytics.Internal.DxPromise<IConnectionStringDefinition[]>);
        createViewModel(): ISpecifyJsonConnectionPageViewModel;
        commit(): JQuery.Promise<IJsonDataSourceWizardState, any, any>;
        canNext(): boolean;
        initialize(state: any): JQuery.Promise<IWizardPage, any, any>;
        _specifySourceData: ChooseJsonSourcePage;
    }
    export function _registerSpecifyJsonConnectionPage(factory: PageFactory, connections: () => IConnectionStringDefinition[], allowCreateNewJsonConnection: boolean, getItemsProviderCallBack: () => DevExpress.Analytics.Utils.IItemsProvider, getJsonConnectionsCallback?: () => DevExpress.Analytics.Internal.DxPromise<IConnectionStringDefinition[]>): void;
    export class SpecifyJsonDataSourceSettingsPage extends FullscreenWizardPage {
        private _dataSourceWizardOptions;
        constructor(_dataSourceWizardOptions: _DataSourceWizardOptions);
        registerSections(): void;
        getNextSectionId(sectionId: string): string;
        canNext(): boolean;
    }
    export function _registerSpecifyJsonDataSourceSettingsPage(factory: FullscreenWizardPageFactory, dataSourceWizardOptions: _DataSourceWizardOptions): void;
    export class SpecifySqlDataSourceSettingsPage extends FullscreenWizardPage {
        private _dataSourceWizardOptions;
        constructor(_dataSourceWizardOptions: _MultiQueryDataSourceWizardOptions);
        getNextSectionId(sectionId: string): string | any[];
        registerSections(): void;
    }
    export function _registerSpecifySqlDataSourceSettingsPage(factory: FullscreenWizardPageFactory, dataSourceWizardOptions: _MultiQueryDataSourceWizardOptions): void;
    export class SpecifyMongoDBDataSourceSettingsPage extends FullscreenWizardPage {
        private _dataSourceWizardOptions;
        protected _requestWrapper: DevExpress.QueryBuilder.Utils.RequestWrapper;
        constructor(_dataSourceWizardOptions: _DataSourceWizardOptions);
        registerSections(): void;
        getNextSectionId(sectionId: string): string;
        canNext(): boolean;
    }
    export function _registerSpecifyMongoDBDataSourceSettingsPage(factory: FullscreenWizardPageFactory, dataSourceWizardOptions: _DataSourceWizardOptions): void;
    export class FullscreenDataSourceWizard extends FullscreenWizard {
        private _dataSourceWizardOptions;
        constructor(factory: FullscreenWizardPageFactory, _dataSourceWizardOptions: _DataSourceWizardOptions);
        initialize(state: IDataSourceWizardState, createIterator?: (pageFactory: PageFactory, stateManager: StateManager) => PageIterator): void;
        canRunWizard(): boolean;
        _description(): string;
    }
    export class FullscreenDataSourceWizardPageIterator extends PageIterator {
        private _dataSourceOptions;
        constructor(factory: PageFactory, stateManager: StateManager, _dataSourceOptions: _DataSourceWizardOptions, onResetPage: (page: _WrappedWizardPage) => void);
        private _shouldSelectDataSource;
        getNextPageId(pageId?: string): string;
    }
    export function _createDataSourceFullscreenWizard(dataSourceWizardOptions: _MultiQueryDataSourceWizardOptions): FullscreenDataSourceWizard;
}
declare module DevExpress.Analytics.Wizard.Internal {
    import SqlDataConnection = DevExpress.Analytics.Data.SqlDataConnection;
    import ISelectStatementResponse = DevExpress.QueryBuilder.Utils.ISelectStatementResponse;
    import TableQuery = DevExpress.Analytics.Data.TableQuery;
    import DxPromise = DevExpress.Analytics.Internal.DxPromise;
    import ISqlQueryViewModel = DevExpress.QueryBuilder.Utils.ISqlQueryViewModel;
    import BaseRenderingModel = DevExpress.Analytics.Serializer.Native.BaseRenderingModel;
    import IRenderingModelBase = DevExpress.Analytics.Serializer.Native.IRenderingModelBase;
    import IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel;
    import IValueAccessor = DevExpress.Analytics.Serializer.Native.IValueAccessor;
    import PropertyChangedEventArgs = DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs;
    import StoredProcQuery = DevExpress.Analytics.Data.StoredProcQuery;
    import DBStoredProcedure = DevExpress.Analytics.Data.DBStoredProcedure;
    import IItemsProvider = DevExpress.Analytics.Utils.IItemsProvider;
    import IDataMemberInfo = DevExpress.Analytics.Utils.IDataMemberInfo;
    import IDBSchemaProvider = DevExpress.Analytics.Data.IDBSchemaProvider;
    import IPathRequest = DevExpress.Analytics.Utils.IPathRequest;
    import BaseEmptyModel = DevExpress.Analytics.Serializer.Native.BaseEmptyModel;
    import DxDeferred = DevExpress.Analytics.Internal.DxDeferred;
    import ChangeSignal = DevExpress.Analytics.Serializer.Native.ChangeSignal;
    import IAction = DevExpress.Analytics.Utils.IAction;
    import DataSourceParameter = DevExpress.Analytics.Data.DataSourceParameter;
    import DBStoredProcedureArgument = DevExpress.Analytics.Data.DBStoredProcedureArgument;
    import Disposable = DevExpress.Analytics.Utils.Disposable;
    import FieldListProvider = DevExpress.Analytics.Internal.FieldListProvider;
    import MaybeAccessor = DevExpress.Analytics.Serializer.Native.MaybeAccessor;
    import Editor = DevExpress.Analytics.Widgets.Editor;
    import IEditorViewModel = DevExpress.Analytics.Widgets.IEditorViewModel;
    import IObjectPropertyOptions = DevExpress.Analytics.Widgets.IObjectPropertyOptions;
    import ISerializationInfo = DevExpress.Analytics.Utils.ISerializationInfo;
    import IJsonDataSourceJsonSourcePageSettings = DevExpress.Analytics.Wizard.IJsonDataSourceJsonSourcePageSettings;
    import IJsonDataSourceJsonSourceValidatable = DevExpress.Analytics.Wizard.IJsonDataSourceJsonSourceValidatable;
    import IJsonSourcePageSettingsViewModel = DevExpress.Analytics.Wizard.IJsonSourcePageSettingsViewModel;
    import IObjectPropertiesViewModel = DevExpress.Analytics.Widgets.IObjectPropertiesViewModel;
    import ObjectProperties = DevExpress.Analytics.Widgets.ObjectProperties;
    import JsonDataSource = DevExpress.Analytics.Data.JsonDataSource;
    import ISerializationInfoArray = DevExpress.Analytics.Utils.ISerializationInfoArray;
    import RequestWrapper = DevExpress.QueryBuilder.Utils.RequestWrapper;
    import JsonParameter = DevExpress.Analytics.Data.JsonParameter;
    import DesignerRootModel = DevExpress.Analytics.Internal.DesignerRootModel;
    import IModelAction = DevExpress.Analytics.Internal.IModelAction;
    import IModelActionProvider = DevExpress.Analytics.Internal.IModelActionProvider;
    import IExpressionOptions = DevExpress.Analytics.Widgets.IExpressionOptions;
    import ObjectCtor = DevExpress.Analytics.Data.ObjectCtor;
    import ObjectDataMember = DevExpress.Analytics.Data.ObjectDataMember;
    import ObjectDataSourceMethodBase = DevExpress.Analytics.Data.ObjectDataSourceMethodBase;
    import ObjectParameter = DevExpress.Analytics.Data.ObjectParameter;
    import DerivedSource = DevExpress.Analytics.Serializer.Native.DerivedSource;
    import ILocalizationInfo = DevExpress.Analytics.Internal.ILocalizationInfo;
    import ISerializableModel = DevExpress.Analytics.Utils.ISerializableModel;
    import UndoEngine = DevExpress.Analytics.Utils.UndoEngine;
    import IQueryBuilderOptions = DevExpress.Querybuilder.IQueryBuilderOptions;
    import IDataSourceBase = DevExpress.Analytics.Data.IDataSourceBase;
    import IDataSourceDBSchema = DevExpress.Analytics.Data.IDataSourceDBSchema;
    import SqlDataSource = DevExpress.Analytics.Data.SqlDataSource;
    import DbObjectDragDropHandler = DevExpress.QueryBuilder.Internal.DbObjectDragDropHandler;
    import QueryModel = DevExpress.QueryBuilder.Elements.QueryModel;
    import IRetrieveQuerySqlCallback = DevExpress.Analytics.Wizard.IRetrieveQuerySqlCallback;
    import ValueChangedEvent = DevExpress.ui.dxTextBox.ValueChangedEvent;
    import IDataSourceInfo = DevExpress.Analytics.Internal.IDataSourceInfo;
    import CodeResolver = DevExpress.Analytics.Internal.CodeResolver;
    import ITreeListOptions = DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
    import TreeListItemFactory = DevExpress.Analytics.Widgets.Internal.TreeListItemFactory;
    import TreeListItemModel = DevExpress.Analytics.Widgets.Internal.TreeListItemModel;
    import ITreeListItemViewModel = DevExpress.Analytics.Widgets.Internal.ITreeListItemViewModel;
    import FederationDataSource = DevExpress.Analytics.Data.FederationDataSource;
    import IRebuildSchemaResponse = DevExpress.QueryBuilder.Utils.IRebuildSchemaResponse;
    import _DataSourceWizardOptions = DevExpress.Analytics.Wizard._DataSourceWizardOptions;
    import _WrappedWizardPage = DevExpress.Analytics.Wizard._WrappedWizardPage;
    import StateManager = DevExpress.Analytics.Wizard.StateManager;
    import IBeforeWizardPageInitializeEventArgs = DevExpress.Analytics.Wizard.IBeforeWizardPageInitializeEventArgs;
    import IWizardPageEventArgs = DevExpress.Analytics.Wizard.IWizardPageEventArgs;
    import WizardDragDropHandler = DevExpress.Analytics.Internal.WizardDragDropHandler;
    import IPopupEditorViewModel = DevExpress.Analytics.Widgets.Internal.IPopupEditorViewModel;
    import PopupEditorModelBase = DevExpress.Analytics.Widgets.Internal.PopupEditorModelBase;
    import ResizeHelper = DevExpress.Analytics.Widgets.Internal.ResizeHelper;
    import getParentContainer = DevExpress.Analytics.Internal.getParentContainer;
    import IFederationQuery = DevExpress.QueryBuilder.Utils.IFederationQuery;
    import FederationTable = DevExpress.QueryBuilder.Internal.FederationTable;
    import SelectQuery = DevExpress.Analytics.Data.SelectQuery;
    import IQueryBuilderSurfaceCreator = DevExpress.QueryBuilder.Internal.IQueryBuilderSurfaceCreator;
    import QueryBuilderRootModel = DevExpress.QueryBuilder.Internal.QueryBuilderRootModel;
    import Properties = DevExpress.ui.dxDataGrid.Properties;
    import TransformQuery = DevExpress.Analytics.Data.TransformQuery;
    import UnionQuery = DevExpress.Analytics.Data.UnionQuery;
    import ObjectType = DevExpress.Analytics.Data.ObjectType;
    import TreeListController = DevExpress.Analytics.Widgets.Internal.TreeListController;
    import IItemsExtender = DevExpress.Analytics.Internal.IItemsExtender;
    import PathRequest = DevExpress.Analytics.Utils.PathRequest;
    import TreeListSearchOptions = DevExpress.Analytics.Widgets.Internal.TreeListSearchOptions;
    import CustomSqlQuery = DevExpress.Analytics.Data.CustomSqlQuery;
    import ISelectStatementPopupViewModel = DevExpress.Analytics.Wizard.ISelectStatementPopupViewModel;
    import PageFactory = DevExpress.Analytics.Wizard.PageFactory;
    import IWizardPage = DevExpress.Analytics.Wizard.IWizardPage;
    import IWizardPageSectionMetadata = DevExpress.Analytics.Wizard.IWizardPageSectionMetadata;
    import EventManager = DevExpress.Analytics.Utils.EventManager;
    import IWizardEvents = DevExpress.Analytics.Wizard.IWizardEvents;
    import IDataSourceWizardState = DevExpress.Analytics.Wizard.IDataSourceWizardState;
    import IConnectionStringDefinition = DevExpress.Analytics.Wizard.IConnectionStringDefinition;
    import IConnectionStringDefinitions = DevExpress.Analytics.Wizard.IConnectionStringDefinitions;
    import IDataSourceWizardConnectionStrings = DevExpress.Analytics.Wizard.IDataSourceWizardConnectionStrings;
    export class SelectQuerySqlTextProvider {
        private _selectStatementCallback;
        private _connection;
        constructor(_selectStatementCallback: (connection: DevExpress.Analytics.Data.SqlDataConnection, queryJSON: string) => DevExpress.Analytics.Internal.DxPromise<ISelectStatementResponse>, _connection: () => DevExpress.Analytics.Data.SqlDataConnection);
        getQuerySqlText(newQuery: DevExpress.Analytics.Data.TableQuery): DevExpress.Analytics.Internal.DxPromise<ISelectStatementResponse>;
    }
    export interface ISqlQueryControlViewModel extends IViewModel {
        template: string;
        caption: string;
        runQueryBuilderDisabled: boolean;
    }
    export interface ISqlQueryControl extends IRenderingModelBase<ISqlQueryControlViewModel> {
        isNextDisabled: boolean;
        isFinishDisabled: boolean;
        setQuery: (query: DevExpress.QueryBuilder.Utils.ISqlQueryViewModel, isInProcess?: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>) => DevExpress.Analytics.Internal.DxPromise<any>;
        getQuery: () => DevExpress.QueryBuilder.Utils.ISqlQueryViewModel;
        runQueryBuilderDisabled: boolean;
        template: string;
    }
    export interface ISelectStatementQueryControlViewModel extends ISqlQueryControlViewModel {
        aceAvailable: boolean;
        aceOptions: any;
        additionalOptions: any;
        disableCustomSql: boolean;
        sqlString: string;
        sqlStringSource: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>;
        onSqlStringChanged: (e: {
            value: string;
        }) => void;
        languageHelper: unknown;
    }
    export class SelectStatementQueryControl extends BaseRenderingModel<ISelectStatementQueryControlViewModel> implements ISqlQueryControl {
        deferredUpdateViewModel(): boolean;
        tableQueryString: string;
        query: DevExpress.QueryBuilder.Utils.ISqlQueryViewModel;
        private needToCustomizeParameters;
        private _sqlTextProvider;
        constructor(sqlTextProvider: SelectQuerySqlTextProvider, disableCustomSql: any);
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<SelectStatementQueryControl>): void;
        createViewModel(): ISelectStatementQueryControlViewModel;
        private _writeSqlString;
        private _refreshAnswers;
        template: string;
        aceOptions: {
            showLineNumbers: boolean;
            showPrintMargin: boolean;
            enableBasicAutocompletion: boolean;
            enableLiveAutocompletion: boolean;
            readOnly: boolean;
            highlightSelectedWord: boolean;
            showGutter: boolean;
            highlightActiveLine: boolean;
        };
        additionalOptions: {
            onChange: (session: any) => void;
            onValueChange: (editor: any) => void;
            changeTimeout: number;
            overrideEditorFocus: boolean;
            setUseWrapMode: boolean;
        };
        aceAvailable: any;
        languageHelper: {
            getLanguageMode: () => string;
            createCompleters: () => any[];
        };
        caption: string;
        sqlString: string;
        setQuery(query: DevExpress.QueryBuilder.Utils.ISqlQueryViewModel, isInProcess?: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>): DevExpress.Analytics.Internal.DxPromise<ISelectStatementResponse>;
        getQuery(): DevExpress.QueryBuilder.Utils.ISqlQueryViewModel;
        isNextDisabled: boolean;
        isFinishDisabled: boolean;
        hasCustomSql: boolean;
        get runQueryBuilderDisabled(): boolean;
        disableCustomSql: boolean;
    }
    export interface IStoredProceduresQueryControlViewModel extends ISqlQueryControlViewModel {
        storedProcedures: DevExpress.Analytics.Data.DBStoredProcedure[];
        selectedProcedure: DevExpress.Analytics.Data.DBStoredProcedure[];
        onSelectionChanged: (e: {
            addedItems?: DevExpress.Analytics.Data.DBStoredProcedure[];
        }) => void;
        onContentReady: (e: {
            component: {
                scrollToItem: (item: unknown) => void;
            };
        }) => void;
        generateStoredProcedureDisplayName: (procedure: DevExpress.Analytics.Data.DBStoredProcedure) => string;
    }
    export class StoredProceduresQueryControl extends BaseRenderingModel<IStoredProceduresQueryControlViewModel> implements ISqlQueryControl {
        deferredUpdateViewModel(): boolean;
        private _query;
        private _needToProcessParameters;
        private static _availableConvertToParameter;
        private _listSelection;
        private get _selectedProcedure();
        private set _selectedProcedure(value);
        constructor();
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<StoredProceduresQueryControl>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<StoredProceduresQueryControl>): void;
        createViewModel(): IStoredProceduresQueryControlViewModel;
        private _refreshAnswers;
        template: string;
        storedProcedures: DevExpress.Analytics.Data.DBStoredProcedure[];
        selectedProcedure: DevExpress.Analytics.Data.DBStoredProcedure[];
        caption: string;
        scrollActiveItem(e: {
            component: {
                scrollToItem: (item: unknown) => void;
            };
        }): void;
        static generateStoredProcedureDisplayName(procedure: DevExpress.Analytics.Data.DBStoredProcedure): string;
        setQuery(query: DevExpress.Analytics.Data.StoredProcQuery): DevExpress.Analytics.Internal.DxPromise<void>;
        getQuery(): DevExpress.Analytics.Data.StoredProcQuery;
        isNextDisabled: boolean;
        isFinishDisabled: boolean;
        get runQueryBuilderDisabled(): boolean;
    }
    export interface IAddQueriesTreeListCallbacks {
        deleteAction?: (name: string) => any;
        showQbCallBack?: (name?: string, isCustomQuery?: boolean) => any;
        disableCustomSql?: boolean;
    }
    export class DBSchemaItemsProvider extends BaseEmptyModel implements IItemsProvider {
        private _callBack;
        private _tables;
        private _views;
        private _procedures;
        private _queries;
        private _customQueries;
        private _rootItems;
        itemsChanged: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        constructor(dbSchemaProvider: DevExpress.Analytics.Data.IDBSchemaProvider, customQueries: DevExpress.Analytics.Serializer.Native.IValueAccessor<ISqlQueryViewModel[]>, showQbCallBack: any, disableCustomSql: any, afterCheckToggled: (node: TreeNodeBase) => void);
        itemsRequestDeferreds: DevExpress.Analytics.Internal.DxDeferred[];
        private addRequestDeferred;
        private _checkedRootNodesCount;
        getItems: (path: DevExpress.Analytics.Utils.IPathRequest) => DevExpress.Analytics.Internal.DxPromise<IDataMemberInfo[]>;
        hasCheckedItems(): boolean;
        nextButtonDisabled(): boolean;
        hasParametersToEdit(): boolean;
        dispose(): void;
        get tables(): TreeNode;
        get views(): TreeNode;
        get procedures(): ParameterTreeNode;
        get queries(): QueriesTreeNode;
        get customQueries(): DevExpress.Analytics.Serializer.Native.IValueAccessor<ISqlQueryViewModel[]>;
    }
    export const defaultObjectDataSourceItemSpecifics: string;
    export interface ITreeNodeViewModel extends IViewModel {
        checked: boolean;
        visible: boolean;
        disabled: boolean;
        selectionDisabled: boolean;
        popoverVisible?: boolean;
        onPopoverHidden?: () => void;
        popoverListItems?: () => unknown[];
        itemClickAction?: (e: {
            itemData: {
                addAction: () => void;
            };
        }) => void;
        target?: string;
        className?: string;
    }
    export class TreeNodeBase extends BaseRenderingModel<ITreeNodeViewModel> implements IDataMemberInfo {
        name: string;
        displayName: string;
        specifics: string;
        private _afterCheckToggled;
        _parentNode: TreeNodeBase;
        constructor(name: string, displayName: string, specifics: string, isChecked?: boolean, afterCheckToggled?: (node: TreeNodeBase) => void, pathParts?: string[]);
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<TreeNodeBase>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<TreeNodeBase>): void;
        createViewModel(): ITreeNodeViewModel;
        protected _readChecked(): boolean;
        refreshChecked(): void;
        unChecked(): boolean;
        toggleChecked(): void;
        setChecked(value: boolean): void;
        isList: boolean;
        path: string;
        pathParts: string[];
        _checked: boolean;
        checked: boolean;
    }
    export class TreeLeafNode extends TreeNodeBase {
        name: string;
        displayName: string;
        specifics: string;
        constructor(name: string, displayName: string, specifics: string, isChecked?: boolean, nodeArguments?: any, afterCheckToggled?: (node: TreeNodeBase) => void, pathParts?: string[]);
        arguments: DevExpress.Analytics.Data.DBStoredProcedureArgument[];
        hasQuery: boolean;
    }
    export class TreeNode extends TreeNodeBase {
        constructor(name: string, displayName: string, specifics: string, isChecked: boolean, afterCheckToggled?: (node: TreeNodeBase) => void, pathParts?: string[]);
        protected _readChecked(): boolean;
        refreshChecked(): void;
        protected _readCountChecked(): number;
        initialized(): boolean;
        setChecked(value: boolean): void;
        initializeChildren(children: TreeNodeBase[]): void;
        protected onChildrenChanged(): void;
        countChecked: number;
        isList: boolean;
        children: TreeNodeBase[];
    }
    export class ParameterTreeNode extends TreeNode {
        constructor(name: string, displayName: string, specifics: string, isChecked: boolean, afterCheckToggled?: (node: TreeNodeBase) => void, pathParts?: string[]);
        protected _readCountChecked(): number;
        hasParamsToEdit: boolean;
    }
    export class QueriesTreeNode extends ParameterTreeNode implements IPopoverListOptions {
        constructor(name: string, displayName: string, specifics: string, isChecked: boolean, callbacks?: IAddQueriesTreeListCallbacks, afterCheckToggled?: (node: TreeNodeBase) => void);
        protected onChildrenChanged(): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<QueriesTreeNode>): void;
        createViewModel(): ITreeNodeViewModel;
        addAction: {
            clickAction: (item: any) => any;
            imageClassName: string;
            imageTemplateName: string;
            templateName: string;
            text: string;
        };
        getActions(context: any): DevExpress.Analytics.Utils.IAction[];
        popoverListItems(): any;
        showPopover(): void;
        itemClickAction: (e: {
            itemData: {
                addAction: any;
            };
        }) => void;
        addQuery: any;
        addCustomQuery: any;
        target: any;
        className: string;
        popoverVisible: boolean;
        disableCustomSql: () => boolean;
        selectionDisabled: boolean;
    }
    export class TreeQueryNode extends TreeLeafNode {
        query?: any;
        constructor(name: string, displayName: string, specifics: string, isChecked: boolean, parameters: DevExpress.Analytics.Data.DataSourceParameter[], callbacks: IAddQueriesTreeListCallbacks, afterCheckToggled?: (node: TreeLeafNode) => void, query?: any, pathParts?: string[]);
        setObservableName(getter: () => string, setter: (value: string) => void): void;
        editAction: {
            clickAction: (item: any) => any;
            imageClassName: string;
            imageTemplateName: string;
            text: string;
        };
        removeAction: {
            clickAction: (item: any) => void;
            imageClassName: string;
            imageTemplateName: string;
            text: string;
        };
        getActions(context: any): DevExpress.Analytics.Utils.IAction[];
        editQuery: any;
        removeQuery: any;
        parameters: DevExpress.Analytics.Data.DataSourceParameter[];
    }
    export class FieldTreeNode extends TreeNodeBase {
        constructor(name: string, displayName: string, specifics: string, isChecked: boolean, pathParts: string[], afterCheckToggled?: (node: TreeNodeBase) => void, isDraggable?: boolean);
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FieldTreeNode>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FieldTreeNode>): void;
        createViewModel(): ITreeNodeViewModel;
        visible: boolean;
        isComplex: boolean;
        dragData: any;
        disabled: boolean;
    }
    export class DataMemberTreeNode extends TreeNode {
        constructor(name: string, displayName: string, specifics: string, isChecked: boolean, pathParts: string[], afterCheckToggled?: (node: DataMemberTreeNode) => void);
        protected _readChecked(): boolean;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<DataMemberTreeNode>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<DataMemberTreeNode>): void;
        createViewModel(): ITreeNodeViewModel;
        setChecked(value: boolean): void;
        visible: boolean;
        children: (DataMemberTreeNode | FieldTreeNode)[];
        isComplex: boolean;
    }
    export class SingleCheckedDataMemberTreeNode extends DataMemberTreeNode {
        constructor(name: string, displayName: string, specifics: string, isChecked: boolean, pathParts: string[], afterCheckToggled?: (node: DataMemberTreeNode) => void);
        protected _readChecked(): boolean;
        children: FieldTreeNode[];
    }
    export class TreeNodeItemsProvider extends Disposable implements IItemsProvider {
        itemsChanged: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        private _fullTreeLoaded;
        protected _rootItems: DataMemberTreeNode[];
        protected _resetRootItems: (items: DevExpress.Analytics.Utils.IDataMemberInfo[]) => void;
        private _checkedRootNodesCount;
        private _createTree;
        private _createTreePart;
        private _setChecked;
        selectAllItems(onlyRoot?: boolean): DevExpress.Analytics.Internal.DxPromise<any>;
        selectItemsByPath(path: string): DevExpress.Analytics.Internal.DxPromise<any>;
        selectItemByPath(path: string): DevExpress.Analytics.Internal.DxPromise<any>;
        protected _getParentNode(pathRequest: DevExpress.Analytics.Utils.IPathRequest): DataMemberTreeNode;
        protected _getDefaultTreeNodeCheckState(item: DevExpress.Analytics.Utils.IDataMemberInfo): boolean;
        constructor(fieldListProvider: DevExpress.Analytics.Internal.FieldListProvider, rootItems: DevExpress.Analytics.Serializer.Native.IValueAccessor<IDataMemberInfo[]>, generateTreeNode: (item: DevExpress.Analytics.Utils.IDataMemberInfo, isChecked: boolean, pathParts: string[]) => DataMemberTreeNode, generateTreeLeafNode: (item: DevExpress.Analytics.Utils.IDataMemberInfo, isChecked: boolean, pathParts: string[]) => FieldTreeNode);
        hasCheckedItems(): boolean;
        getItems: (path: DevExpress.Analytics.Utils.IPathRequest, collectChilds?: boolean) => DevExpress.Analytics.Internal.DxPromise<IDataMemberInfo[]>;
        getRootItems: () => DataMemberTreeNode[];
        isList(dataMember: DevExpress.Analytics.Utils.IDataMemberInfo, parentNode: DataMemberTreeNode): boolean;
    }
    export class JsonTreeNodeItemsProvider extends TreeNodeItemsProvider implements IItemsProvider {
        constructor(fieldListProvider: DevExpress.Analytics.Internal.FieldListProvider, rootItems: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IDataMemberInfo[]>, generateTreeNode: (item: DevExpress.Analytics.Utils.IDataMemberInfo, isChecked: boolean, pathParts: string[]) => DataMemberTreeNode, generateTreeLeafNode: (item: DevExpress.Analytics.Utils.IDataMemberInfo, isChecked: boolean, pathParts: string[]) => FieldTreeNode);
        protected _getDefaultTreeNodeCheckState(item: DevExpress.Analytics.Utils.IDataMemberInfo): boolean;
        getNodeByPath(pathRequest: DevExpress.Analytics.Utils.IPathRequest): DataMemberTreeNode;
    }
    export function getLocalizedValidationErrorMessage(emptyValueErrorMessage: string, localizedPropertyName?: string, subProperty?: string): string;
    export interface IJsonStringEditorViewModel extends IEditorViewModel<string> {
        aceAvailable: boolean;
        languageHelper: {
            getLanguageMode: () => string;
            createCompleters: () => any[];
        };
        isValid: boolean;
        editorContainer: (editor: any) => void;
        aceOptions: any;
        additionalOptions: any;
        jsonStringValidationRules: Array<any>;
        showDropBorders: boolean;
        uploadFile: (e: any) => void;
        uploadTitle: string;
    }
    export class JsonStringEditor extends Editor<string, JsonDataSourceJsonSourcePageStringSettings> {
        constructor(modelPropertyInfo: DevExpress.Analytics.Utils.ISerializationInfo, options: DevExpress.Analytics.Widgets.IObjectPropertyOptions);
        uploadFile(args: {
            event: Event;
        }): void;
        createViewModel(): IJsonStringEditorViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<JsonStringEditor>): void;
        aceAvailable: any;
        editorContainer: any;
        languageHelper: {
            getLanguageMode: () => string;
            createCompleters: () => any[];
        };
        aceOptions: {
            showLineNumbers: boolean;
            highlightActiveLine: boolean;
            showPrintMargin: boolean;
            enableBasicAutocompletion: boolean;
            enableLiveAutocompletion: boolean;
        };
        readonly isValid: boolean;
        additionalOptions: {
            onChangeAnnotation: (session: any) => void;
            onBlur: () => void;
        };
        jsonStringValidationRules: Array<any>;
    }
    export class JsonBasicHttpAuth extends BaseEmptyModel {
        password: string;
        userName: string;
    }
    export abstract class JsonDataSourceJsonSourcePageSettingsBase<TViewModel extends DevExpress.Analytics.Wizard.IJsonSourcePageSettingsViewModel = DevExpress.Analytics.Wizard.IJsonSourcePageSettingsViewModel> extends BaseRenderingModel<TViewModel> implements IJsonDataSourceJsonSourceValidatable {
        deferredUpdateViewModel(): boolean;
        dispose(): void;
        protected _createGrid(rootContext: DevExpress.Analytics.Internal.DesignerRootModel): DevExpress.Analytics.Widgets.ObjectProperties;
        protected _validationGroup: any;
        protected _validationSummary: any;
        private _onValidationGroupInitialized;
        private _onValidationGroupDisposing;
        protected _onValidationSummaryInitialized(args: any): void;
        private _onValidationSummaryDisposing;
        protected _repaintSummary(): void;
        abstract _validatorsReady: boolean;
        _validate(): void;
        validationGroup: {
            onInitialized: (args: any) => void;
            onDisposing: (args: any) => void;
            validate: () => void;
        };
        validationSummary: {
            onInitialized: (args: any) => void;
            onDisposing: (args: any) => void;
        };
        isValid: boolean;
        grid: DevExpress.Analytics.Widgets.IObjectPropertiesViewModel;
        cssClass?: unknown;
        createViewModel(): TViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<JsonDataSourceJsonSourcePageSettingsBase<TViewModel>>): void;
    }
    export class JsonDataSourceJsonSourcePageStringSettings extends JsonDataSourceJsonSourcePageSettingsBase implements IJsonDataSourceJsonSourcePageSettings {
        onChange(_onChange: () => void): any;
        _validatorsReady: boolean;
        private _isJsonSourceValid;
        isEmpty(): boolean;
        reset(): void;
        setValue(dataSource: DevExpress.Analytics.Data.JsonDataSource): void;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        applySettings(jsonDataSource: DevExpress.Analytics.Data.JsonDataSource): void;
        constructor(rootContext: DevExpress.Analytics.Internal.DesignerRootModel);
        private _readIsValid;
        validationGroup: any;
        validationSummary: any;
        stringSource: string;
        aceEditorHasErrors: boolean;
        cssClass: {
            "dxrd-wizard-json-string-source-grid": boolean;
        };
    }
    export class JsonDataSourceJsonSourcePageUriSettings extends JsonDataSourceJsonSourcePageSettingsBase implements IJsonDataSourceJsonSourcePageSettings {
        private _requestWrapper;
        private _itemsProvider?;
        isUriValid: boolean;
        private _lastValidatedJsonSourceJSON;
        private _authNameValidatorInstance;
        private _isInitUri;
        private _collectionItemNamePlaceholder;
        private _lastValidateDeferred;
        sourceUriValidatorsReady: boolean;
        basicAuthValidatorsReady: boolean;
        validationRequested: boolean;
        private _getPatchedParameter;
        private _validateUriSource;
        private _isParametersValid;
        private _isBasicHttpAuthValid;
        private _lastValidationMessage;
        private _getSerializedUriSource;
        _sourceUriValidationCallback: (params: any) => boolean;
        private _getSourceUriInfo;
        private _getBasicHttpAuthInfo;
        private _getParametersInfo;
        private _getResultUriInfo;
        private _getResultUri;
        private _appendPathSegmentsToUri;
        private _appendQuerySegmentsToUri;
        private get _noEmptyProperties();
        private _refreshDerivedProperties;
        constructor(_requestWrapper: DevExpress.QueryBuilder.Utils.RequestWrapper, _itemsProvider?: DevExpress.Analytics.Utils.IItemsProvider, rootContext?: DevExpress.Analytics.Internal.DesignerRootModel);
        protected _onValidationSummaryInitialized(args: any): void;
        _applyParametersToSource(jsonDataSource: DevExpress.Analytics.Data.JsonDataSource): void;
        applySettings(jsonDataSource: DevExpress.Analytics.Data.JsonDataSource): void;
        getInfo(): DevExpress.Analytics.Utils.ISerializationInfoArray;
        reset(): void;
        setValue(dataSource: DevExpress.Analytics.Data.JsonDataSource): void;
        dispose(): void;
        onChange(_onChange: () => void): any;
        isEmpty(): boolean;
        _validate(): void;
        sourceUri: string;
        basicHttpAuth: JsonBasicHttpAuth;
        parameters: DevExpress.Analytics.Data.JsonParameter[];
        resultUri: string;
        _validatorsReady: boolean;
    }
    export class ObjectDataSourceParameterProperty extends BaseEmptyModel {
        private _parameter;
        private _itemsProvider;
        switchPropertyType(): void;
        isExpression(): boolean;
        private _generateInfo;
        private _initGetInfo;
        private _patchOriginalParameterValue;
        private _afterInitialize;
        private _subscribeProperties;
        isPropertyVisible(propertyName: string): boolean;
        getVisiblePropertyDependencies(propertyName: string): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        constructor(_parameter: DevExpress.Analytics.Data.ObjectParameter, _itemsProvider: DevExpress.Analytics.Utils.IItemsProvider);
        actions: DevExpress.Analytics.Internal.IModelAction[];
        actionProviders: DevExpress.Analytics.Internal.IModelActionProvider[];
        reset: () => void;
        getInfo: () => DevExpress.Analytics.Utils.ISerializationInfoArray;
        type: string;
        value: any;
        expression: DevExpress.Analytics.Widgets.IExpressionOptions;
    }
    export interface IObjectDataSourceParameterEditorAddOnViewModel extends IViewModel {
        isExpression: boolean;
        switchEditors: () => void;
    }
    export class ObjectDataSourceParametersModel extends Disposable {
        _grids: DevExpress.Analytics.Widgets.IObjectPropertiesViewModel[];
        displayName: string;
        constructor(parametersMethod: DevExpress.Analytics.Data.ObjectDataSourceMethodBase, itemsProvider: DevExpress.Analytics.Utils.IItemsProvider, rootContext?: DevExpress.Analytics.Internal.DesignerRootModel);
    }
    export interface IChooseObjectParametersViewModel extends IViewModel {
        ctorParametersObject: ObjectDataSourceParametersModel;
        dataMemberParametersObject: ObjectDataSourceParametersModel;
    }
    export class ChooseObjectMemberParameters extends BaseRenderingModel<IChooseObjectParametersViewModel> {
        private _itemsProvider;
        protected _rootContext?: DevExpress.Analytics.Internal.DesignerRootModel;
        deferredUpdateViewModel(): boolean;
        private _updateParameters;
        constructor(_itemsProvider: DevExpress.Analytics.Utils.IItemsProvider, _rootContext?: DevExpress.Analytics.Internal.DesignerRootModel);
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseObjectMemberParameters>): void;
        createViewModel(): IChooseObjectParametersViewModel;
        updateCtorParameters(method: DevExpress.Analytics.Data.ObjectDataSourceMethodBase): void;
        updateMethodParameters(method: DevExpress.Analytics.Data.ObjectDataSourceMethodBase): void;
        ctorParametersObject: ObjectDataSourceParametersModel;
        dataMemberParametersObject: ObjectDataSourceParametersModel;
    }
    export class ChooseObjectParameters extends ChooseObjectMemberParameters {
        constructor(selectedCtor: DevExpress.Analytics.Serializer.Native.IValueAccessor<ObjectCtor>, selectedDataMembers: DevExpress.Analytics.Serializer.Native.IValueAccessor<ObjectDataMember[]>, itemsProvider: DevExpress.Analytics.Utils.IItemsProvider, rootContext?: DevExpress.Analytics.Internal.DesignerRootModel);
    }
    export interface IQueryBuilderPopupDesigner {
        model: DevExpress.QueryBuilder.Elements.QueryModel;
        updateSurface: () => void;
        showPreview: () => void;
        dataPreview: any;
        fieldDragHandler: DevExpress.QueryBuilder.Internal.DbObjectDragDropHandler;
        undoEngine: DevExpress.Analytics.Utils.UndoEngine;
    }
    export interface IQueryBuilderPopupViewModel extends IViewModel {
        isVisible: boolean;
        okButtonDisabled: boolean;
        showLoadIndicator: boolean;
        qbOptions: DevExpress.Querybuilder.IQueryBuilderOptions;
        popupViewModel: (element: HTMLElement, visible: boolean) => unknown;
        getDisplayText: (key: string) => string;
        previewHandler: () => void;
        cancelHandler: () => void;
        okHandler: () => void;
    }
    export abstract class QueryBuilderPopupBase extends BaseRenderingModel<IQueryBuilderPopupViewModel> {
        customizeQBInitializationData: (options: DevExpress.Querybuilder.IQueryBuilderOptions) => DevExpress.Querybuilder.IQueryBuilderOptions;
        deferredUpdateViewModel(): boolean;
        protected _rtl: boolean;
        protected _dataSource: DevExpress.Analytics.Data.IDataSourceDBSchema;
        protected _applyQuery: any;
        constructor(applyNewQuery: any, rtl?: boolean, customizeQBInitializationData?: (options: DevExpress.Querybuilder.IQueryBuilderOptions) => DevExpress.Querybuilder.IQueryBuilderOptions);
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<QueryBuilderPopupBase>): void;
        createViewModel(): IQueryBuilderPopupViewModel;
        static customizeQueryBuilderActions: (sender: any, args: {
            Actions: DevExpress.Analytics.Utils.IAction[];
        }) => void;
        show(query: any, dataSource: DevExpress.Analytics.Data.IDataSourceDBSchema): void;
        cancelHandler(): void;
        previewHandler(): void;
        okHandler(): void;
        abstract createQuery(): DevExpress.Analytics.Utils.ISerializableModel;
        abstract getDataSource(): DevExpress.Analytics.Data.IDataSourceBase;
        onHiddingHandler(): void;
        popupViewModel(element: HTMLElement, visible: boolean): {
            visible: boolean;
            onHiding: () => void;
            title: string;
            showTitle: boolean;
            shading: boolean;
            fullScreen: boolean;
            width: string;
            height: string;
            container: HTMLElement;
            wrapperAttr: {
                class: string;
            };
            position: {
                of: HTMLElement;
            };
            onHidding: () => void;
        };
        getDisplayText(key: any): string;
        localizationIdMap: {
            [key: string]: DevExpress.Analytics.Internal.ILocalizationInfo;
        };
        querySource: {};
        dbSchemaProvider: DevExpress.Analytics.Data.IDBSchemaProvider;
        designer: IQueryBuilderPopupDesigner;
        qbOptions: DevExpress.Querybuilder.IQueryBuilderOptions;
        isVisible: boolean;
        okButtonDisabled: boolean;
        showLoadIndicator: boolean;
    }
    export class QueryBuilderPopup extends QueryBuilderPopupBase {
        customizeQBInitializationData: (options: DevExpress.Querybuilder.IQueryBuilderOptions) => DevExpress.Querybuilder.IQueryBuilderOptions;
        protected _applyQuery: DevExpress.Analytics.Wizard.IRetrieveQuerySqlCallback;
        constructor(applyNewQuery: DevExpress.Analytics.Wizard.IRetrieveQuerySqlCallback, rtl?: boolean, customizeQBInitializationData?: (options: DevExpress.Querybuilder.IQueryBuilderOptions) => DevExpress.Querybuilder.IQueryBuilderOptions);
        getDataSource(): DevExpress.Analytics.Data.SqlDataSource;
        createQuery(): DevExpress.Analytics.Data.TableQuery;
    }
    export interface IParameter {
        name: string;
        value: any;
        type?: string;
    }
    export enum WizardSectionPosition {
        Left = 1,
        TopLeft = 2,
        BottomLeft = 3,
        Right = 4,
        TopRight = 5,
        BottomRight = 6,
        Top = 7,
        Bottom = 8
    }
    export interface IJsonDataSourceWizardCallbacks {
        getParameters?: () => IParameter[];
    }
    export interface IDataSourceWizardCallbacks extends IJsonDataSourceWizardCallbacks {
        selectStatement?: (connection: DevExpress.Analytics.Data.SqlDataConnection, queryJSON: string) => DevExpress.Analytics.Internal.DxPromise<ISelectStatementResponse>;
        finishCallback?: (wizardModel: any) => DevExpress.Analytics.Internal.DxPromise<any>;
        customQueriesPreset?: (dataSource: DevExpress.Analytics.Data.SqlDataSource) => DevExpress.Analytics.Internal.DxPromise<ISqlQueryViewModel[]>;
        customizeQBInitData?: (data: any) => any;
        validateJsonUri?: (data: any) => any;
        getItemsProviderCallback?: () => DevExpress.Analytics.Utils.IItemsProvider;
        fieldListsCallback?: (request: DevExpress.Analytics.Utils.IPathRequest, dataSource?: DevExpress.Analytics.Internal.IDataSourceInfo, useCache?: boolean) => DevExpress.Analytics.Internal.DxPromise<IDataMemberInfo[]>;
    }
    export interface IPopoverListOptions {
        showPopover: () => void;
        target?: string;
        popoverListItems: () => any[];
        className?: string;
        popoverVisible: boolean;
        position?: any;
        popupContainer?: string;
    }
    export interface ICustomQueryTreeListItemViewModel extends ITreeListItemViewModel {
        queryName: string;
        queryNameHasChanged: (event: DevExpress.ui.dxTextBox.ValueChangedEvent) => void;
    }
    export class CustomQueryTreeListItem extends TreeListItemModel {
        protected _getTemplateName(): string;
        protected _getCustomizedTemplateName(isEditable: boolean): string;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<CustomQueryTreeListItem>): void;
        createViewModel(): DevExpress.Analytics.Widgets.Internal.ITreeListItemViewModel;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<CustomQueryTreeListItem>): void;
        queryName: string;
    }
    export class MultiQueryTreeListItemFactory extends TreeListItemFactory {
        createItem(options: DevExpress.Analytics.Widgets.Internal.ITreeListOptions, path?: string[], onItemsVisibilityChanged?: () => void, rtl?: boolean, resolver?: DevExpress.Analytics.Internal.CodeResolver): DevExpress.Analytics.Widgets.Internal.TreeListItemModel;
    }
    export interface IMultiQueryDataSourceWizardCallbacks extends IDataSourceWizardCallbacks {
        sqlDataSourceResultSchema?: (dataSource: DevExpress.Analytics.Data.SqlDataSource) => DevExpress.Analytics.Internal.DxPromise<IRebuildSchemaResponse>;
        federationDataSourceResultSchema?: (dataSource: DevExpress.Analytics.Data.FederationDataSource) => DevExpress.Analytics.Internal.DxPromise<{
            resultSchemaJSON: string;
        }>;
    }
    export interface IParametersViewModelConverter {
        createParameterViewModel(parameter: DevExpress.Analytics.Data.DataSourceParameter): any;
        getParameterFromViewModel(parameterViewModel: any): DevExpress.Analytics.Data.DataSourceParameter;
    }
    export interface IWizardPageStyle {
        top?: any;
        bottom?: any;
        left?: any;
        right?: any;
        width?: any;
        height?: any;
        display?: any;
    }
    export function getSectionStyle(position: WizardSectionPosition, defaultMargin?: number, isVisible?: boolean): IWizardPageStyle;
    export function _createBeforeInitializePageEventArgs<TWizard extends {
        stateManager: DevExpress.Analytics.Wizard.StateManager;
    }>(page: DevExpress.Analytics.Wizard._WrappedWizardPage, self: TWizard): DevExpress.Analytics.Wizard.IBeforeWizardPageInitializeEventArgs<TWizard>;
    export function _createPageEventArgs<TWizard>(page: DevExpress.Analytics.Wizard._WrappedWizardPage, self: TWizard): DevExpress.Analytics.Wizard.IWizardPageEventArgs<TWizard>;
    export function _isMoreThanOneDataSourceTypeAvailable(dataSourceOptions: DevExpress.Analytics.Wizard._DataSourceWizardOptions): boolean;
    export interface IFederationQueryBuilderCallbacks {
        joinCallBack?: (name?: string) => any;
        unionCallBack?: (name?: string) => any;
        transformCallBack?: (name?: string) => any;
    }
    export interface IFederationAddQueriesTreeListCallbacks extends IAddQueriesTreeListCallbacks {
        showQbCallBacks: IFederationQueryBuilderCallbacks;
    }
    export class FederatedQueriesTreeNode extends QueriesTreeNode {
        callbacks?: IFederationAddQueriesTreeListCallbacks;
        constructor(name: string, displayName: string, specifics: string, isChecked: boolean, callbacks?: IFederationAddQueriesTreeListCallbacks, afterCheckToggled?: (node: TreeNodeBase) => void);
        addAction: {
            clickAction: () => void;
            imageClassName: string;
            imageTemplateName: string;
            templateName: string;
            text: string;
        };
        getActions(context: {
            path: string;
        }): Array<any>;
        popoverListItems(): Array<any>;
        className: string;
    }
    export interface IFederationQueryBuilderPopupViewModel extends IPopupEditorViewModel {
        title: () => string;
        cssClass: string;
        maxHeight: string;
        width: string;
        height: string;
        rtl: boolean;
        loaded: boolean;
        onShowing: () => void;
        onHiding: () => void;
        getPopupContainer: (element: HTMLElement, container?: string) => HTMLElement;
        fieldListModel: DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
        popupContentTemplate: string;
        resizeHelper: DevExpress.Analytics.Widgets.Internal.ResizeHelper;
        resultGridHeight: number;
    }
    export class FederationQueryBuilderPopupBase<TViewModel extends IFederationQueryBuilderPopupViewModel = IFederationQueryBuilderPopupViewModel> extends PopupEditorModelBase<TViewModel> {
        onSaveCallback: (query: DevExpress.QueryBuilder.Utils.IFederationQuery) => void;
        protected _dataSource: DevExpress.Analytics.Data.FederationDataSource;
        rtl: boolean;
        onCloseCallback?: () => void;
        protected _aliasValidationRule: {
            type: string;
            validationCallback: (options: any) => void;
            readonly message: any;
        };
        protected _aliasValidationCallback(alias: string, data: {
            key: string;
            alias: string;
        }): boolean;
        constructor(onSaveCallback: (query: DevExpress.QueryBuilder.Utils.IFederationQuery) => void, _dataSource: DevExpress.Analytics.Data.FederationDataSource, rtl?: boolean, onCloseCallback?: () => void);
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FederationQueryBuilderPopupBase<TViewModel>>): void;
        createViewModel(): TViewModel;
        dispose(): void;
        addDataMember(item: DevExpress.Analytics.Widgets.Internal.ITreeListItemViewModel | DevExpress.Analytics.Widgets.Internal.TreeListItemModel, position?: {
            left: number;
            top: number;
        }): void;
        save(): void;
        close(): void;
        popupTarget(): string;
        onHiding(): void;
        selectedPath: string;
        dragDropHandler: DevExpress.Analytics.Internal.WizardDragDropHandler;
        fieldListModel: DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
        title: () => string;
        getPopupContainer: typeof DevExpress.Analytics.Internal.getParentContainer;
        loaded: boolean;
        maxHeight: string;
        width: string;
        height: string;
        cssClass: string;
        resultGridHeight: number;
        resizeHelper: DevExpress.Analytics.Widgets.Internal.ResizeHelper;
        popupContentTemplate: string;
    }
    export class FederationTablesExpressionFieldListProvider implements IItemsProvider {
        private provider;
        private tables;
        getItems(pathRequest: any): DevExpress.Analytics.Internal.DxPromise<DevExpress.Analytics.Utils.IDataMemberInfo[]>;
        constructor(provider: DevExpress.Analytics.Utils.IItemsProvider, tables: () => DevExpress.QueryBuilder.Internal.FederationTable[]);
    }
    export interface IFederationSelectQBGridAllColumns {
        column: string;
        table: string;
        key: string;
    }
    export interface IFederationSelectQBGridColumnsExpressions extends IFederationSelectQBGridAllColumns {
        alias: string;
        index: number;
        isExpression: boolean;
        expression: string;
    }
    export interface IFederationSelectPopupViewModel extends IFederationQueryBuilderPopupViewModel {
        queryBuilderSurfaceCreator: DevExpress.QueryBuilder.Internal.IQueryBuilderSurfaceCreator;
        joinResultCollapsed: boolean;
        joinResultCollapsedAccessor: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        addRowDisabled: boolean;
        addRow: () => void;
        columnsGrid: unknown;
        gridResizeHelper: DevExpress.Analytics.Widgets.Internal.ResizeHelper;
    }
    export class FederationSelectQueryBuilderPopup extends FederationQueryBuilderPopupBase<IFederationSelectPopupViewModel> {
        private _qbOptions;
        private _bindingContext;
        private _gridComponent;
        private _onContentReady;
        private _getQuery;
        private _querySources;
        private _afterChangeColumn;
        private _changeColumn;
        private _switchEditors;
        private _deleteRow;
        private _onRowUpdating;
        protected _aliasValidationCallback(alias: string, data: {
            key: string;
            alias: string;
        }): boolean;
        dispose(): void;
        private _generateKey;
        private _isSelectAllItemByKey;
        constructor(onSaveCallback: (query: DevExpress.Analytics.Data.SelectQuery) => void, dataSource: DevExpress.Analytics.Data.FederationDataSource, rtl?: boolean, onCloseCallback?: () => void);
        saveStateSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FederationSelectQueryBuilderPopup>): void;
        createViewModel(): IFederationSelectPopupViewModel;
        private _createCellExpressionOptions;
        save(): void;
        addRow(): void;
        canSave(): boolean;
        addDataMember(item: DevExpress.Analytics.Widgets.Internal.ITreeListItemViewModel | DevExpress.Analytics.Widgets.Internal.TreeListItemModel, position?: {
            left: number;
            top: number;
        }): void;
        show(query: DevExpress.Analytics.Data.SelectQuery): void;
        popupTarget(): string;
        gridResizeHelper: DevExpress.Analytics.Widgets.Internal.ResizeHelper;
        columnsGrid: DevExpress.ui.dxDataGrid.Properties;
        addRowDisabled: boolean;
        popupContentTemplate: string;
        columnsExpressions: IFederationSelectQBGridColumnsExpressions[];
        allColumns: IFederationSelectQBGridAllColumns[];
        queryBuilderSurfaceCreator: DevExpress.QueryBuilder.Internal.IQueryBuilderSurfaceCreator;
        querySource: {};
        designer: DevExpress.QueryBuilder.Internal.QueryBuilderRootModel;
        joinResultCollapsed: boolean;
        selectQuery: DevExpress.Analytics.Data.SelectQuery;
        width: string;
        height: string;
        cssClass: string;
    }
    export class TransformResultSchemaProvider implements IItemsProvider {
        itemsChanged: DevExpress.Analytics.Serializer.Native.ChangeSignal;
        constructor(itemsProvider: DevExpress.Analytics.Utils.IItemsProvider, transformData: () => ITransformSource[], currentPath: () => string[], itemsChanged?: DevExpress.Analytics.Serializer.Native.ChangeSignal);
        dispose: () => void;
        getItems: (path: DevExpress.Analytics.Utils.IPathRequest) => DevExpress.Analytics.Internal.DxPromise<IDataMemberInfo[]>;
    }
    export interface ITransformSource {
        columns: DevExpress.Analytics.Utils.IDataMemberInfo[];
        column: string;
        name: string;
        key: string;
        alias: string;
        transform: {
            value: boolean;
            disabled: boolean;
            onValueChanged: (e: {
                value: boolean;
            }) => void;
        };
    }
    export interface IFederationTransformPopupViewModel extends IFederationQueryBuilderPopupViewModel {
        transformGrid: unknown;
        transformGridTitle: string;
        transformResultGridTitle: string;
        transformResultCollapsed: boolean;
        transformResultCollapsedAccessor: DevExpress.Analytics.Serializer.Native.IValueAccessor<boolean>;
        resultFieldListModel: DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
    }
    export class FederationTransformQueryBuilderPopup extends FederationQueryBuilderPopupBase<IFederationTransformPopupViewModel> {
        private _transformGridWidget;
        private _resultItemsChanged;
        private _createTransformSource;
        private _updateColumns;
        protected _aliasValidationCallback(alias: string, data: {
            alias: string;
            key: string;
        }): boolean;
        constructor(onSaveCallback: (query: DevExpress.Analytics.Data.TransformQuery) => void, dataSource: DevExpress.Analytics.Data.FederationDataSource, rtl?: boolean, onCloseCallback?: () => void);
        saveStateSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FederationTransformQueryBuilderPopup>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FederationTransformQueryBuilderPopup>): void;
        createViewModel(): IFederationTransformPopupViewModel;
        private _saveStateChanged;
        private _onSaveStateChanged;
        dispose(): void;
        addDataMember(item: DevExpress.Analytics.Widgets.Internal.ITreeListItemViewModel | DevExpress.Analytics.Widgets.Internal.TreeListItemModel): void;
        updateColumns(): void;
        canSave(): boolean;
        save(): void;
        onHiding(): void;
        show(query: DevExpress.Analytics.Data.TransformQuery): void;
        transformGrid: any;
        transformGridTitle: string;
        transformResultGridTitle: string;
        transformResultCollapsed: boolean;
        transformSources: ITransformSource[];
        resultFieldListModel: DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
        currentPath: string[];
        get currentPathString(): string;
        transformQuery: DevExpress.Analytics.Data.TransformQuery;
        popupContentTemplate: string;
    }
    export interface IUnionSourceRow {
        source: string;
        name: string;
    }
    export interface IUnionColumnRow {
        name: string;
        alias: string;
        key: string;
    }
    export interface IFederationUnionPopupViewModel extends IFederationQueryBuilderPopupViewModel {
        sourcesGrid: unknown;
        aliasGrid: unknown;
    }
    export class FederationUnionQueryBuilderPopup extends FederationQueryBuilderPopupBase<IFederationUnionPopupViewModel> {
        private _sourcesGridWidget;
        private _aliasGridWidget;
        private _unionAllFromCheckBox;
        private _publishGridDataSource;
        protected _aliasValidationCallback(alias: string, data: {
            alias: string;
            key: string;
        }): boolean;
        constructor(onSaveCallback: (query: DevExpress.Analytics.Data.UnionQuery) => void, dataSource: DevExpress.Analytics.Data.FederationDataSource, rtl?: boolean, onCloseCallback?: () => void);
        saveStateSources(): DevExpress.Analytics.Serializer.Native.DerivedSource[];
        protected getButtonItems(): unknown[];
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FederationUnionQueryBuilderPopup>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FederationUnionQueryBuilderPopup>): void;
        createViewModel(): IFederationUnionPopupViewModel;
        private queriesSources;
        private _refreshSources;
        private _refreshQueryLists;
        dispose(): void;
        addDataMember(item: DevExpress.Analytics.Widgets.Internal.ITreeListItemViewModel | DevExpress.Analytics.Widgets.Internal.TreeListItemModel): void;
        canSave(): boolean;
        save(): void;
        onHiding(): void;
        show(query: DevExpress.Analytics.Data.UnionQuery): void;
        aliasGrid: any;
        sourcesGrid: any;
        unionQuery: DevExpress.Analytics.Data.UnionQuery;
        unionAll: boolean;
        columns: IUnionColumnRow[];
        sources: IUnionSourceRow[];
        popupContentTemplate: string;
    }
    export class ObjectTypeDescriptions {
        types: DevExpress.Analytics.Data.ObjectType[];
        constructor(model: any);
    }
    export interface IObjectSchemaProvider extends IItemsProvider {
        getObjectTypeDescriptions: () => DevExpress.Analytics.Internal.DxPromise<ObjectTypeDescriptions>;
    }
    export function getObjectTypeDescriptionsCallback(requestWrapper: DevExpress.QueryBuilder.Utils.RequestWrapper, context: string): DevExpress.Analytics.Internal.DxPromise<ObjectTypeDescriptions>;
    export class ObjectSchemaProvider extends Disposable implements IObjectSchemaProvider {
        private _requestWrapper;
        private _objectTypeDescriptionsPromise;
        constructor(_requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper);
        dispose(): void;
        getItems: (IPathRequest: any) => DevExpress.Analytics.Internal.DxPromise<IDataMemberInfo[]>;
        getSchemaByPath(pathRequest: DevExpress.Analytics.Utils.IPathRequest, objectSchema: ObjectTypeDescriptions): DevExpress.Analytics.Utils.IDataMemberInfo[];
        getObjectTypeDescriptions(context?: string): DevExpress.Analytics.Internal.DxPromise<ObjectTypeDescriptions>;
    }
    export class ChooseObjectTypesTreelistController extends TreeListController {
        canSelect(value: DevExpress.Analytics.Widgets.Internal.TreeListItemModel): boolean;
    }
    export interface IChooseObjectTypesViewModel extends IViewModel {
        availableTypesTreelistModel: DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
        types: DevExpress.Analytics.Data.ObjectType[];
        scrollViewHeight: string;
    }
    export class ChooseObjectTypes extends BaseRenderingModel<IChooseObjectTypesViewModel> {
        constructor(provider: ObjectSchemaProvider);
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseObjectTypes>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseObjectTypes>): void;
        createViewModel(): IChooseObjectTypesViewModel;
        availableTypesTreelistModel: DevExpress.Analytics.Widgets.Internal.ITreeListOptions;
        types: DevExpress.Analytics.Data.ObjectType[];
        selectedType: DevExpress.Analytics.Data.ObjectType;
        selectedCtor: DevExpress.Analytics.Data.ObjectCtor;
        selectedPath: string;
        scrollViewHeight: string;
    }
    export interface IChooseObjectDataMembersViewModel extends IViewModel {
        dataMembers: DevExpress.Analytics.Data.ObjectDataMember[];
        selectedDataMembers: DevExpress.Analytics.Data.ObjectDataMember[];
        onSelectionChanged: (e: {
            addedItems: DevExpress.Analytics.Data.ObjectDataMember[];
        }) => void;
    }
    export class ChooseObjectDataMembers extends BaseRenderingModel<IChooseObjectDataMembersViewModel> {
        private _type;
        private _ctor;
        constructor(_type: () => DevExpress.Analytics.Data.ObjectType, _ctor: DevExpress.Analytics.Serializer.Native.IValueAccessor<ObjectCtor>);
        private _listSelection;
        private coerceSelection;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<ChooseObjectDataMembers>): void;
        createViewModel(): IChooseObjectDataMembersViewModel;
        dataMembers: DevExpress.Analytics.Data.ObjectDataMember[];
        selectedDataMembers: DevExpress.Analytics.Data.ObjectDataMember[];
    }
    export class FederationDataSourceItemsExtender implements IItemsExtender {
        private _rootItems;
        constructor(_rootItems: () => DevExpress.Analytics.Internal.IDataSourceInfo[]);
        afterItemsFilled(request: DevExpress.Analytics.Utils.PathRequest, items: DevExpress.Analytics.Utils.IDataMemberInfo[]): void;
        beforeItemsFilled(request: DevExpress.Analytics.Utils.PathRequest, items: DevExpress.Analytics.Utils.IDataMemberInfo[]): boolean;
    }
    export class FederationTreeNodeProvider extends TreeNodeItemsProvider {
        constructor(fieldListProvider: DevExpress.Analytics.Internal.FieldListProvider, rootItems: DevExpress.Analytics.Serializer.Native.IValueAccessor<IDataMemberInfo[]>, callBacks: IFederationQueryBuilderCallbacks, customQueries: DevExpress.Analytics.Serializer.Native.IValueAccessor<IFederationQuery[]>, afterCheckToggled: (node: TreeNodeBase) => void);
        private _queries;
        private _customQueries;
        private _callBack;
        isList(dataMember: DevExpress.Analytics.Utils.IDataMemberInfo, parentNode: FederationDataMemberTreeNode): boolean;
    }
    class FederationDataMemberTreeNode extends DataMemberTreeNode {
        constructor(name: string, displayName: string, specifics: string, isListType: boolean, isChecked: boolean, pathParts: string[], afterCheckToggled?: (node: DataMemberTreeNode) => void);
        isListType: boolean;
    }
    export {};
    export class DBSchemaTreeListController extends TreeListController {
        private _customizeDBSchemaTreeListActions;
        searchOptions: DevExpress.Analytics.Widgets.Internal.TreeListSearchOptions;
        constructor(_customizeDBSchemaTreeListActions: (item: DevExpress.Analytics.Utils.IDataMemberInfo, actions: DevExpress.Analytics.Utils.IAction[]) => void, searchOptions?: DevExpress.Analytics.Widgets.Internal.TreeListSearchOptions);
        getActions(value: DevExpress.Analytics.Widgets.Internal.TreeListItemModel): DevExpress.Analytics.Utils.IAction[];
        canSelect(value: DevExpress.Analytics.Widgets.Internal.TreeListItemModel): boolean;
    }
    export class SelectStatementPopup extends BaseRenderingModel<DevExpress.Analytics.Wizard.ISelectStatementPopupViewModel> {
        private _apply;
        deferredUpdateViewModel(): boolean;
        constructor(_apply: (query: DevExpress.Analytics.Data.CustomSqlQuery) => void);
        show(query: DevExpress.Analytics.Data.CustomSqlQuery): void;
        createViewModel(): DevExpress.Analytics.Wizard.ISelectStatementPopupViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<SelectStatementPopup>): void;
        isVisible: boolean;
        data: string;
        query: DevExpress.Analytics.Data.CustomSqlQuery;
        aceOptions: {
            showLineNumbers: boolean;
            showPrintMargin: boolean;
            enableBasicAutocompletion: boolean;
            enableLiveAutocompletion: boolean;
            readOnly: boolean;
            highlightSelectedWord: boolean;
            showGutter: boolean;
            highlightActiveLine: boolean;
        };
        aceAvailable: any;
        additionalOptions: unknown;
        languageHelper: {
            getLanguageMode: () => string;
            createCompleters: () => any[];
        };
    }
    export class ParametersTreeListItemBase extends Disposable implements IDataMemberInfo {
        private _displayName;
        constructor(parameter: {
            name: string;
            displayName?: string;
        });
        dataSourceParameter: {
            name: string;
            value?: unknown;
            type?: string;
            isValid?: boolean;
        };
        editor: DevExpress.Analytics.Utils.IEditorInfo;
        isList: boolean;
        contenttemplate: string;
        actionsTemplate: string;
        get name(): string;
        get displayName(): string;
    }
    export class ParametersTreeListItem extends ParametersTreeListItemBase {
        parent: ParametersTreeListRootItem;
        constructor(parameter: {
            name: string;
        }, parent: ParametersTreeListRootItem);
        query(): DevExpress.QueryBuilder.Utils.ISqlQueryViewModel;
    }
    export class ParametersTreeListRootItemBase extends BaseEmptyModel implements IDataMemberInfo {
        constructor(name: string);
        name: string;
        displayName: string;
        isList: boolean;
        specifics: string;
        parameters: ParametersTreeListItemBase[];
        removeChild(parameter: ParametersTreeListItemBase): void;
    }
    export class ParametersTreeListRootItem extends ParametersTreeListRootItemBase {
        private _query;
        constructor(query: DevExpress.QueryBuilder.Utils.ISqlQueryViewModel);
        query(): DevExpress.QueryBuilder.Utils.ISqlQueryViewModel;
    }
    export class ParametersTreeListController extends TreeListController {
        private _createNewParameter;
        private _rootItems;
        constructor(rootItems: ParametersTreeListRootItemBase[], createNewParameter: (queryName: string, parameters: {
            name: string;
        }[]) => any);
        hasItems(item: DevExpress.Analytics.Utils.IDataMemberInfo): boolean;
        getActions(treeListItem: DevExpress.Analytics.Widgets.Internal.TreeListItemModel & {
            data: ParametersTreeListRootItem | ParametersTreeListItem;
        }): DevExpress.Analytics.Utils.IAction[];
        canSelect(value: DevExpress.Analytics.Widgets.Internal.TreeListItemModel): boolean;
    }
    export class WizardPageSectionFactory extends PageFactory {
        registerMetadata<T extends DevExpress.Analytics.Wizard.IWizardPage>(pageId: string, metadata: DevExpress.Analytics.Wizard.IWizardPageSectionMetadata<T>): void;
        metadata: {
            [key: string]: DevExpress.Analytics.Wizard.IWizardPageSectionMetadata<IWizardPage>;
        };
    }
    export class WrappedWizardPageSection extends _WrappedWizardPage {
        pageId: string;
        page: DevExpress.Analytics.Wizard.IWizardPage;
        onChange: (callback: () => void) => void;
        constructor(pageId: string, page: DevExpress.Analytics.Wizard.IWizardPage, metadata: DevExpress.Analytics.Wizard.IWizardPageSectionMetadata<IWizardPage>);
    }
    export class WizardPageSection extends BaseEmptyModel {
        pageId: string;
        metadata: DevExpress.Analytics.Wizard.IWizardPageSectionMetadata<IWizardPage>;
        resetPage(): void;
        setPage(page: DevExpress.Analytics.Wizard._WrappedWizardPage): void;
        constructor(pageId: string, metadata: DevExpress.Analytics.Wizard.IWizardPageSectionMetadata<IWizardPage>);
        page: DevExpress.Analytics.Wizard._WrappedWizardPage;
    }
    export class WizardPageSectionIterator {
        pageFactory: WizardPageSectionFactory;
        stateManager: DevExpress.Analytics.Wizard.StateManager;
        private _resetPageCallback;
        private _pagesIds;
        private _pages;
        private _resetPages;
        private _tryResetPageByMetadata;
        private _resetPage;
        private _createNewPage;
        private _getPage;
        private _getNextPage;
        private _getPageIndex;
        resetNextPages(pageId: string): void;
        constructor(pageFactory: WizardPageSectionFactory, stateManager: DevExpress.Analytics.Wizard.StateManager, _resetPageCallback: (pageId: string) => void);
        getStartPage(): WrappedWizardPageSection;
        getNextPage(currentPageId: string): DevExpress.Analytics.Internal.DxPromise<WrappedWizardPageSection[]>;
        getCurrentState(): any;
        getNextPageId(pageId?: string): string | string[];
    }
    export class WizardPageProcessor extends Disposable {
        pageFactory: WizardPageSectionFactory;
        dispose(): void;
        static __loadingStateFunctionName: string;
        stateManager: DevExpress.Analytics.Wizard.StateManager;
        iterator: WizardPageSectionIterator;
        events: DevExpress.Analytics.Utils.EventManager<WizardPageProcessor, IWizardEvents<WizardPageProcessor>>;
        protected _createLoadingState(page: DevExpress.Analytics.Wizard.IWizardPage): void;
        protected _createNextAction(page: DevExpress.Analytics.Wizard.IWizardPage): void;
        private _loadingTimeout;
        private _changeTimeout;
        protected _loadingState(active: any): void;
        protected _extendedNextAction(): void;
        constructor(pageFactory: WizardPageSectionFactory, _loadingState?: (boolean: any) => void, _nextAction?: () => void);
        private _resetPageById;
        initialize(state: DevExpress.Analytics.Wizard.IDataSourceWizardState, createIterator?: (pageFactory: WizardPageSectionFactory, stateManager: DevExpress.Analytics.Wizard.StateManager) => WizardPageSectionIterator): void;
        private _canNext;
        private _canFinish;
        private _initPage;
        getPageById(pageId: any): WizardPageSection;
        start(): void;
        finishAction(): DevExpress.Analytics.Internal.DxPromise<any>;
        private _nextAction;
        sections: WizardPageSection[];
        isLoading: boolean;
    }
    export class DataSourceWizardConnectionStringsHolder extends BaseEmptyModel {
        constructor(connections?: DevExpress.Analytics.Wizard.IConnectionStringDefinitions);
        sql: DevExpress.Analytics.Wizard.IConnectionStringDefinition[];
        json: DevExpress.Analytics.Wizard.IConnectionStringDefinition[];
        mongodb: DevExpress.Analytics.Wizard.IConnectionStringDefinition[];
    }
    export function connectionStringReads(holder: DataSourceWizardConnectionStringsHolder): DevExpress.Analytics.Wizard.IDataSourceWizardConnectionStrings;
}
declare module DevExpress.Querybuilder {
    import QueryBuilderRootModel = DevExpress.QueryBuilder.Internal.QueryBuilderRootModel;
    import IDBSchemaProvider = DevExpress.Analytics.Data.IDBSchemaProvider;
    import IItemsProvider = DevExpress.Analytics.Utils.IItemsProvider;
    import RequestWrapper = DevExpress.QueryBuilder.Utils.RequestWrapper;
    import IJSQueryBuilderCallbacks = DevExpress.QueryBuilder.Internal.IJSQueryBuilderCallbacks;
    import IJSDesignerBindingCommonOptions = DevExpress.Analytics.Internal.IJSDesignerBindingCommonOptions;
    import IDataSourceBase = DevExpress.Analytics.Data.IDataSourceBase;
    import DxAnalyticsComponentCommon = DevExpress.Analytics.Internal.DxAnalyticsComponentCommon;
    import JSDesignerBindingCommon = DevExpress.Analytics.Internal.JSDesignerBindingCommon;
    import DxDeferred = DevExpress.Analytics.Internal.DxDeferred;
    export class JSQueryBuilder {
        queryBuilderModel?: DevExpress.QueryBuilder.Internal.QueryBuilderRootModel;
        constructor(queryBuilderModel?: DevExpress.QueryBuilder.Internal.QueryBuilderRootModel);
        UpdateLocalization(localization: any): void;
        GetQueryBuilderModel(): DevExpress.QueryBuilder.Internal.QueryBuilderRootModel;
        GetJsonQueryModel(): {
            Query: any;
        };
        GetSaveQueryModel(): {
            queryLayout: string;
            connection: string;
        };
        SerializeDataConnection(): string;
        AdjustControlCore(): void;
        Save(): void;
        ShowPreview(): void;
        IsQueryValid(): boolean;
        OnCallback(result: any): void;
    }
    export interface IQueryBuilderOptions extends IJSDesignerBindingCommonOptions {
        updateModel?: (model: DevExpress.QueryBuilder.Internal.QueryBuilderRootModel) => void;
        dataSourceJson?: string;
        queryModelJson?: string;
        querySource: () => {};
        dbSchemaProvider?: () => DevExpress.Analytics.Data.IDBSchemaProvider;
        parametersItemsProvider?: DevExpress.Analytics.Utils.IItemsProvider;
        requestWrapper?: DevExpress.QueryBuilder.Utils.RequestWrapper;
        parametersMode?: string;
        callbacks?: DevExpress.QueryBuilder.Internal.IJSQueryBuilderCallbacks;
        localization?: any;
        rtl?: boolean;
        requestOptions?: {
            host?: string;
            invokeAction: string;
            getLocalizationAction?: string;
        };
        handlerUri?: string;
        dataSource?: DevExpress.Analytics.Data.IDataSourceBase;
        showPropertyGridCondition?: (editableObj: any) => boolean;
    }
    export class EventGenerator {
        static generateQueryBuilderEvents(fireEvent: (eventName: any, args?: any) => void): {
            publicName: string;
            privateName: string;
        }[];
    }
    export class JSQueryBuilderBinding extends JSDesignerBindingCommon<JSQueryBuilder, IQueryBuilderOptions> {
        private options;
        private _deferreds;
        private _callbacks;
        _templateHtml: string;
        private _applyBindings;
        private _initializeCallbacks;
        _createModel(element: any): DevExpress.Analytics.Internal.DxDeferred<QueryBuilderRootModel>;
        constructor(options: IQueryBuilderOptions, customEventRaiser?: any);
        dispose(): void;
        applyBindings(element: HTMLElement): void;
    }
    export class DxQueryBuilder extends DxAnalyticsComponentCommon<IQueryBuilderOptions> {
        getBindingName(): string;
    }
}
declare module DevExpress.Analytics.Widgets.Filtering {
    import BaseEmptyModel = DevExpress.Analytics.Serializer.Native.BaseEmptyModel;
    import CriteriaOperator = DevExpress.Analytics.Criteria.CriteriaOperator;
    import FilterEditorHelper = DevExpress.Analytics.Widgets.FilterEditorHelper;
    import IItemsProvider = DevExpress.Analytics.Utils.IItemsProvider;
    import ICriteriaChangeOperator = DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator;
    import IPropertyLocation = DevExpress.Analytics.Criteria.Utils.IPropertyLocation;
    import BaseRenderingModel = DevExpress.Analytics.Serializer.Native.BaseRenderingModel;
    import IViewModel = DevExpress.Analytics.Serializer.Native.IViewModel;
    import PropertyChangedEventArgs = DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs;
    import IValueAccessor = DevExpress.Analytics.Serializer.Native.IValueAccessor;
    import MaybeAccessor = DevExpress.Analytics.Serializer.Native.MaybeAccessor;
    import PopupService = DevExpress.Analytics.Internal.PopupService;
    import UnaryOperator = DevExpress.Analytics.Criteria.UnaryOperator;
    import OperandProperty = DevExpress.Analytics.Criteria.OperandProperty;
    import IDataMemberInfo = DevExpress.Analytics.Utils.IDataMemberInfo;
    import IFilterEditorTreeListOptions = DevExpress.Analytics.Widgets.IFilterEditorTreeListOptions;
    import AggregateOperand = DevExpress.Analytics.Criteria.AggregateOperand;
    import BetweenOperator = DevExpress.Analytics.Criteria.BetweenOperator;
    import BinaryOperator = DevExpress.Analytics.Criteria.BinaryOperator;
    import FunctionOperator = DevExpress.Analytics.Criteria.FunctionOperator;
    import GroupOperator = DevExpress.Analytics.Criteria.GroupOperator;
    import InOperator = DevExpress.Analytics.Criteria.InOperator;
    import OperandParameter = DevExpress.Analytics.Criteria.OperandParameter;
    import DxDataSource = DevExpress.Analytics.Internal.DxDataSource;
    import OperandValue = DevExpress.Analytics.Criteria.OperandValue;
    import TextBoxProperties = DevExpress.ui.dxTextBox.Properties;
    import SelectBoxProperties = DevExpress.ui.dxSelectBox.Properties;
    import DateBoxProperties = DevExpress.ui.dxDateBox.Properties;
    import IDateTimeOffsetPartsViewModel = DevExpress.Analytics.Widgets.Internal.IDateTimeOffsetPartsViewModel;
    export class CriteriaTypeState extends BaseEmptyModel {
        constructor(specifics?: string, dataType?: string);
        specifics: string;
        dataType: string;
        isUpdated: boolean;
    }
    export interface ICriteriaOperatorSurfaceViewModel extends IViewModel<CriteriaOperatorSurface> {
        templateName: string;
        contentTemplateName: string;
        canRemove: boolean;
        canChange: boolean;
        reverse: boolean;
        css: string;
        displayType: string;
        specifics: string;
        isSelected: boolean;
        leftPart: ICriteriaOperatorSurfaceViewModel;
        rightPart: ICriteriaOperatorSurfaceViewModel | ICriteriaOperatorSurfaceViewModel[];
        remove: () => void;
    }
    export function childSlots<T>(...names: Array<keyof T & string>): string[];
    export class CriteriaOperatorSurface<T extends DevExpress.Analytics.Criteria.CriteriaOperator = DevExpress.Analytics.Criteria.CriteriaOperator> extends BaseRenderingModel<ICriteriaOperatorSurfaceViewModel> {
        deferredUpdateViewModel(): boolean;
        _createLeftPartProperty(value: any): CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
        createChildSurface(item: any, path?: any, actions?: any): CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
        protected get childSlotNames(): string[];
        findChildSlot(child: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>): DevExpress.Analytics.Criteria.Utils.IPropertyLocation;
        getChild(location: DevExpress.Analytics.Criteria.Utils.IPropertyLocation): CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
        setChild(location: DevExpress.Analytics.Criteria.Utils.IPropertyLocation, child: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>): void;
        protected getDisplayType(): string;
        constructor(operator: T, parent: any, fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, path: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>);
        typeState: CriteriaTypeState;
        aggregatedExpression?: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
        specifics: string;
        dataType: string;
        isUpdated: boolean;
        specificsDerived: boolean;
        protected typeAnswered: boolean;
        get items(): Array<DevExpress.Analytics.Criteria.Utils.ICriteriaChangeOperator>;
        displayType: string;
        css: string;
        leftPart: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
        rightPart: any;
        change(type?: any, surface?: any): void;
        remove(surface?: any): void;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<CriteriaOperatorSurface<T>>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<CriteriaOperatorSurface<T>>): void;
        private publishValue;
        createViewModel(): ICriteriaOperatorSurfaceViewModel;
        popupService: DevExpress.Analytics.Internal.PopupService;
        canRemove: boolean;
        operatorType: string;
        isSelected: boolean;
        parent: CriteriaOperatorSurface;
        templateName: string;
        contentTemplateName: string;
        operatorClass: string;
        helper: DevExpress.Analytics.Widgets.FilterEditorHelper;
        reverse: boolean;
        path: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>;
        fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>;
        model: T;
    }
    export interface IUnaryOperandSurfaceViewModel extends ICriteriaOperatorSurfaceViewModel {
        operand: ICriteriaOperatorSurfaceViewModel;
    }
    export class UnaryOperandSurface extends CriteriaOperatorSurface<DevExpress.Analytics.Criteria.UnaryOperator> {
        constructor(operator: DevExpress.Analytics.Criteria.UnaryOperator, parent: any, fieldListProvider?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, path?: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>);
        createChildSurface(item: DevExpress.Analytics.Criteria.CriteriaOperator, path?: any, actions?: any): CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
        createViewModel(): IUnaryOperandSurfaceViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<UnaryOperandSurface>): void;
        dispose(): void;
        protected get childSlotNames(): string[];
        contentTemplateName: string;
        operand: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
    }
    export class OperandSurfaceBase<T extends DevExpress.Analytics.Criteria.CriteriaOperator> extends CriteriaOperatorSurface<T> {
        getRealParent(parent: CriteriaOperatorSurface): CriteriaOperatorSurface;
        getRealProperty(property: any): any;
        getConvertableParameters(destinationSpecifics: string, destinationType: string): any[];
        constructor(operator: T, parent: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>, fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, path: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>);
        get changeTypeItems(): {
            name: string;
            instance: any;
            localizationId: string;
        }[];
        canChange: boolean;
        canRemove: boolean;
        changeValueType: (type: any) => void;
    }
    export interface IOperandPropertySurfaceViewModel extends ICriteriaOperatorSurfaceViewModel {
        propertyName: string;
        displayName: string;
    }
    export class OperandPropertySurface extends OperandSurfaceBase<DevExpress.Analytics.Criteria.OperandProperty> {
        _displayName: string;
        _updateDisplayName(path: any, propertyName: any, displayName: any): void;
        _updateSpecifics(): void;
        constructor(operator: DevExpress.Analytics.Criteria.OperandProperty, parent: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>, fieldListProvider?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, path?: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>);
        fieldsOptions: DevExpress.Analytics.Widgets.IFilterEditorTreeListOptions;
        selectedPath: string;
        displayName: string;
        propertyName: string;
        get items(): any;
        protected getDisplayType(): string;
        changeProperty: (item: DevExpress.Analytics.Utils.IDataMemberInfo) => void;
        createViewModel(): IOperandPropertySurfaceViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<OperandPropertySurface>): void;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<OperandPropertySurface>): void;
        templateName: string;
        operatorClass: string;
    }
    export interface IAggregateOperandSurfaceViewModel extends ICriteriaOperatorSurfaceViewModel {
        property: ICriteriaOperatorSurfaceViewModel;
        aggregatedExpression: ICriteriaOperatorSurfaceViewModel;
        condition: ICriteriaOperatorSurfaceViewModel;
    }
    export class AggregateOperandSurface extends CriteriaOperatorSurface<DevExpress.Analytics.Criteria.AggregateOperand> {
        constructor(operator: DevExpress.Analytics.Criteria.AggregateOperand, parent: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>, fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, path: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>);
        createViewModel(): IAggregateOperandSurfaceViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<AggregateOperandSurface>): void;
        dispose(): void;
        protected get childSlotNames(): string[];
        contentTemplateName: string;
        property: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
        aggregatedExpression: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
        condition: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
    }
    export interface IBetweenOperandSurfaceViewModel extends ICriteriaOperatorSurfaceViewModel {
        property: ICriteriaOperatorSurfaceViewModel;
        begin: ICriteriaOperatorSurfaceViewModel;
        end: ICriteriaOperatorSurfaceViewModel;
    }
    export class BetweenOperandSurface extends CriteriaOperatorSurface<DevExpress.Analytics.Criteria.BetweenOperator> {
        constructor(operator: DevExpress.Analytics.Criteria.BetweenOperator, parent: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>, fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, path: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>);
        createViewModel(): IBetweenOperandSurfaceViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<BetweenOperandSurface>): void;
        dispose(): void;
        protected get childSlotNames(): string[];
        property: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
        end: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
        begin: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
        contentTemplateName: string;
    }
    export interface IBinaryOperandSurfaceViewModel extends ICriteriaOperatorSurfaceViewModel {
        leftOperand: ICriteriaOperatorSurfaceViewModel;
        rightOperand: ICriteriaOperatorSurfaceViewModel;
    }
    export class BinaryOperandSurface extends CriteriaOperatorSurface<DevExpress.Analytics.Criteria.BinaryOperator> {
        constructor(operator: DevExpress.Analytics.Criteria.BinaryOperator, parent: any, fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, path: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>);
        createViewModel(): IBinaryOperandSurfaceViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<BinaryOperandSurface>): void;
        dispose(): void;
        protected get childSlotNames(): string[];
        contentTemplateName: string;
        leftOperand: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
        rightOperand: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
    }
    export interface IFunctionOperandSurfaceViewModel extends ICriteriaOperatorSurfaceViewModel {
        operands: ICriteriaOperatorSurfaceViewModel[];
    }
    export class FunctionOperandSurface extends OperandSurfaceBase<DevExpress.Analytics.Criteria.FunctionOperator> {
        constructor(operator: DevExpress.Analytics.Criteria.FunctionOperator, parent: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>, fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, path: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>);
        protected getDisplayType(): string;
        createViewModel(): IFunctionOperandSurfaceViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<FunctionOperandSurface>): void;
        dispose(): void;
        protected get childSlotNames(): string[];
        canRemove: boolean;
        contentTemplateName: string;
        operands: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>[];
    }
    export interface IGroupOperandSurfaceViewModel extends ICriteriaOperatorSurfaceViewModel {
        operands: ICriteriaOperatorSurfaceViewModel[];
    }
    export class GroupOperandSurface extends CriteriaOperatorSurface<DevExpress.Analytics.Criteria.GroupOperator> {
        constructor(operator: DevExpress.Analytics.Criteria.GroupOperator, parent: any, fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, path: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>);
        change(type: any, surface: any): void;
        remove(surface: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>): void;
        create(type: any): void;
        createViewModel(): IGroupOperandSurfaceViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<GroupOperandSurface>): void;
        dispose(): void;
        protected get childSlotNames(): string[];
        templateName: string;
        operatorClass: string;
        operands: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>[];
        createItems: any;
    }
    export interface IInOperandSurfaceViewModel extends ICriteriaOperatorSurfaceViewModel {
        criteriaOperator: ICriteriaOperatorSurfaceViewModel;
        operands: ICriteriaOperatorSurfaceViewModel[];
        addValue: () => void;
    }
    export class InOperandSurface extends CriteriaOperatorSurface<DevExpress.Analytics.Criteria.InOperator> {
        constructor(operator: DevExpress.Analytics.Criteria.InOperator, parent: any, fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, path: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>);
        createViewModel(): IInOperandSurfaceViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<InOperandSurface>): void;
        dispose(): void;
        addValue: () => void;
        protected get childSlotNames(): string[];
        contentTemplateName: string;
        operands: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>[];
        criteriaOperator: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>;
    }
    export interface IOperandParameterSurfaceViewModel extends ICriteriaOperatorSurfaceViewModel {
        parameterName: string;
    }
    export class OperandParameterSurface extends OperandSurfaceBase<DevExpress.Analytics.Criteria.OperandParameter> {
        constructor(operator: DevExpress.Analytics.Criteria.OperandParameter, parent: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>, fieldListProvider?: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, path?: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>);
        changeParameter: (item: DevExpress.Analytics.Utils.IDataMemberInfo) => void;
        onTypeChanged(): void;
        get items(): any;
        protected getDisplayType(): string;
        createViewModel(): IOperandParameterSurfaceViewModel;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<OperandParameterSurface>): void;
        operatorClass: string;
        parameterName: string;
        templateName: string;
    }
    type LocalizedSelectBoxProperties = DevExpress.ui.dxSelectBox.Properties & {
        displayCustomValue?: boolean;
    };
    type FilterDateBoxProperties = DevExpress.ui.dxDateBox.Properties & {
        closeOnValueChange?: boolean;
    };
    export interface IOperandValueSurfaceViewModel extends ICriteriaOperatorSurfaceViewModel {
        value: string | number | boolean;
        items: any[];
        isEditable: boolean;
        setEditable: (value: boolean) => void;
        isDefaultDisplay: () => boolean;
        getNumberEditorOptions: (element: HTMLElement) => DevExpress.ui.dxTextBox.Properties;
        getStringEditorOptions: (element: HTMLElement) => DevExpress.ui.dxTextBox.Properties;
        getBoolEditorOptions: (element: HTMLElement, root: any) => LocalizedSelectBoxProperties;
        getDateEditorOptions: (element: HTMLElement, root: any, specifics: string) => FilterDateBoxProperties;
        getDatePartOptions: (element: HTMLElement, root: any, parts: DevExpress.Analytics.Widgets.Internal.IDateTimeOffsetPartsViewModel) => FilterDateBoxProperties;
        getUtcOffsetOptions: (element: HTMLElement, root: any, parts: DevExpress.Analytics.Widgets.Internal.IDateTimeOffsetPartsViewModel) => DevExpress.ui.dxSelectBox.Properties;
        dateTimeOffsetParts: DevExpress.Analytics.Widgets.Internal.IDateTimeOffsetPartsViewModel;
        getListEditOptions: (element: HTMLElement, root: any, dataSource: DevExpress.Analytics.Internal.DxDataSource) => DevExpress.ui.dxSelectBox.Properties;
        getEnumEditOptions: (element: HTMLElement, root: any, dataSource: DevExpress.Analytics.Internal.DxDataSource) => DevExpress.ui.dxSelectBox.Properties;
        dataSource: DevExpress.Analytics.Internal.DxDataSource;
    }
    export class OperandValueSurface extends OperandSurfaceBase<DevExpress.Analytics.Criteria.OperandValue> {
        private static _defaultValue;
        private _scroll;
        private _updateDate;
        get items(): any[];
        constructor(operator: DevExpress.Analytics.Criteria.OperandValue, parent: CriteriaOperatorSurface<DevExpress.Analytics.Criteria.CriteriaOperator>, fieldListProvider: DevExpress.Analytics.Serializer.Native.MaybeAccessor<IItemsProvider>, path: DevExpress.Analytics.Serializer.Native.IValueAccessor<string>);
        protected getDisplayType(): string;
        changeValue: () => void;
        isDefaultDisplay(): boolean;
        getDefaultValue(): string;
        scrollTo(element: HTMLElement): void;
        onPropertyChanged(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<OperandValueSurface>): void;
        updateViewModel(args: DevExpress.Analytics.Serializer.Native.PropertyChangedEventArgs<OperandValueSurface>): void;
        createViewModel(): IOperandValueSurfaceViewModel;
        dispose(): void;
        values: any[];
        editedValue: any;
        value: string | number | boolean;
        private dateTimeOffsetParts;
        isEditable: boolean;
        dataSource: DevExpress.Analytics.Internal.DxDataSource;
        templateName: string;
        private _getBaseOptions;
        getDropDownOptions: (element: HTMLElement, $root: any) => {
            container: any;
        };
        getNumberEditorOptions: (element: HTMLElement) => DevExpress.ui.dxTextBox.Properties;
        getStringEditorOptions: (element: HTMLElement) => DevExpress.ui.dxTextBox.Properties;
        getBoolEditorOptions: (element: HTMLElement, $root: any) => LocalizedSelectBoxProperties;
        getDateEditorOptions: (element: HTMLElement, $root: any, specifics: string) => FilterDateBoxProperties;
        getDatePartOptions: (element: HTMLElement, $root: any, parts: DevExpress.Analytics.Widgets.Internal.IDateTimeOffsetPartsViewModel) => FilterDateBoxProperties;
        getUtcOffsetOptions: (element: HTMLElement, $root: any, parts: DevExpress.Analytics.Widgets.Internal.IDateTimeOffsetPartsViewModel) => DevExpress.ui.dxSelectBox.Properties;
        private getPairFocusOut;
        getListEditOptions: (element: HTMLElement, $root: any, dataSource: DevExpress.Analytics.Internal.DxDataSource) => DevExpress.ui.dxSelectBox.Properties;
        getEnumEditOptions: (element: HTMLElement, $root: any, dataSource: DevExpress.Analytics.Internal.DxDataSource) => DevExpress.ui.dxSelectBox.Properties;
        collectValues(): void;
        collectEnumValues(): void;
    }
    export {};
}
declare module DevExpress.Analytics.Widgets.Native {
    export const registerNativeDesignerEditors: () => void;
    export const registerBaseEditorsNative: () => void;
}
declare module DevExpress.Analytics.Localization {
    export function loadMessages(messages: {
        [key: string]: string;
    }): void;
}
declare module DevExpress.Analytics.Widgets.Metadata {
    import ISerializationInfo = DevExpress.Analytics.Utils.ISerializationInfo;
    import ISerializationInfoArray = DevExpress.Analytics.Utils.ISerializationInfoArray;
    export const fontName: DevExpress.Analytics.Utils.ISerializationInfo;
    export const fontSize: DevExpress.Analytics.Utils.ISerializationInfo;
    export const fontSizeUnit: DevExpress.Analytics.Utils.ISerializationInfo;
    export const fontInfo: DevExpress.Analytics.Utils.ISerializationInfoArray;
}
declare module DevExpress.Analytics.Widgets.Ace {
    export function defineAceCriteria(ace: any): void;
    export function defineAceDocComments(ace: any): void;
    export function defineAceThemes(ace: any): void;
    export function getAceThemeName(theme?: string): string;
    export interface IAceEditor {
        require(module: string): any;
        edit(element: HTMLElement): any;
    }
    export function defineAce(ace: any): void;
}
