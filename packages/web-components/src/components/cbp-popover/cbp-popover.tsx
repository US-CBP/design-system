import { Component, Element, Host, h, Method, Prop} from '@stencil/core';
import { setCSSProps, createNamespaceKey, getInvertedContext } from '../../utils/utils';
import { floatUI, floatUIProps } from '../../utils/floatingPlacement';

/**
 * The Popover is a container that may be displayed near a triggering element, similar to a tooltip but more persistent and potentially larger.
 * 
 * @slot - Popover content may be provided in the default slot.
 * @slot cbp-popover-header - The popover header may optionally be placed in this named slot.
 * @slot cbp-popover-actions - Popover action links/buttons may be optionally slotted in this named slot.
 */

@Component({
  tag: 'cbp-popover',
  styleUrl: 'cbp-popover.scss',
})
export class CbpPopover {

  @Element() private host: HTMLElement;

  private control: HTMLElement;

  /** Specifies a unique `id` for the popover, used to wire up the controls and accessibility features. */
  @Prop() uid: string = createNamespaceKey('cbp-popover');

  /** Specifies an accessible label for the popover. Required when no header is supplied but overrides header text when both are present. */
  @Prop() accessibilityText: string;

  /** When set, specifies that the popover is open. This property is usually managed by the triggering control and internal component logic. */
  @Prop({ mutable: true, reflect: true }) open: boolean;

  /** Specifies the popover height in CSS units (preferably relative units such as rem). */
  @Prop() height: string;

  /** Specifies the popover width in CSS units (preferably relative units such as rem). */
  @Prop() width: string;

  /** Sets where the popover will be displayed relative to the triggering control. */
  @Prop({ reflect: true }) position: "top-start" | "top" | "top-end" | "right-start" | "right" | "right-end" | "bottom-start" | "bottom" | "bottom-end" | "left-start" | "left" | "left-end" = "top";
  
  /** Specifies a color variant of the popover such as "danger". */
  @Prop({ reflect: true }) color: "default" | "danger" = 'default';

  /** 
   * Specifies whether the popover header will render a close button near the top of the container.
   * This option should not be used when a close button is present in the actions slot.
   */
  @Prop() headerClose: boolean = false;

  /** Supports adding inline styles as an object. */
  @Prop() sx: any = {};

  /**
   * Specifies the context of the component as it applies to the visual design and whether it inverts when light/dark mode is toggled.
   * Default behavior is "light-inverts" and does not have to be specified.
   */
  @Prop({ reflect: true }) context: "light-inverts" | "light-always" | "dark-inverts" | "dark-always";

  /** A public method for opening the popover. */
  @Method()
  async openPopover() {
    this.open = true;
  }

  /** A public method for closing the popover. */
  @Method()
  async closePopover() {
    this.open = false;
  }

  private handleKeyUp(e) {
    if(e.key == 'Escape') this.closePopover();
  }

  componentDidLoad() {
    setCSSProps(this.host, {
      'height': this.height,
      'width': this.width,
      ...this.sx,
    });

    this.control = document.querySelector(`[aria-controls=${this.host.id}]:not(#${this.host.id} [aria-controls=${this.host.id}])`); 
  }

  componentDidRender() {
    if(!this.control) this.control = document.querySelector(`[aria-controls=${this.host.id}]:not(#${this.host.id} [aria-controls=${this.host.id}])`);

    if(this.open){
      const floatUiprops: floatUIProps= {
          placement: this.position,
          offset: {
            mainAxis: 16,
          },
          flip: true,
          // size: { //Techdebt: overriding the height/width props leading to layout and responsive issues. Need to investigate implementation more to get a better result
          //   width: (parseFloat(window?.getComputedStyle(this.host).getPropertyValue('width'))),
          //   height: (parseFloat(window?.getComputedStyle(this.host).getPropertyValue('height')))
          // },
          shift: true,
        }
  
        floatUI(floatUiprops, this.control, this.host);
      }
  }

  render() {
    return (
      <Host
        id={this.uid}
        role="dialog"
        aria-labelledby={!this.accessibilityText && this.host.querySelector('[slot=cbp-popover-header]') ? `${this.uid}-header` : null}
        aria-label={this.accessibilityText}
        onKeyUp={e => this.handleKeyUp(e)}
      >
        { this.host.querySelector('[slot=cbp-popover-header]') &&
          <div 
            class="cbp-popover-header"
            id={`${this.uid}-header`}
          > 
            <slot name="cbp-popover-header" />
            {this.headerClose ? 
              <cbp-button 
                variant="square"
                target-prop="open" 
                controls={this.uid}
                context={getInvertedContext(this.context)}
                accessibility-text="Close Popover"
                sx='{"margin-left":"auto"}'
              >
                <cbp-icon name="circle-xmark" />
              </cbp-button>
              : ``  
            }
          </div>
        }
        <slot />
        { this.host.querySelector('[slot=cbp-popover-actions]') &&
          <div class="cbp-popover-actions-container">
            <slot name="cbp-popover-actions" />
          </div>
        }
      </Host>
    );
  }
}
