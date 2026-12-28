/** Generic type for a component's props with optional child elements. */
export type Component<Props = Record<string, unknown>> = Props & {
  children?: HTMLElement | HTMLElement[];
};

/** A typed component factory that returns a DOM element. */
export type ComponentFactory<Props = Record<string, unknown>> = (
  component: Component<Props>,
) => HTMLElement;
