import { Component, Element, Host, h, Method, Prop} from '@stencil/core';
import { setCSSProps, getInvertedContext } from '../../utils/utils';
import { floatUI, floatUIProps } from '../../utils/floatingPlacement';

/**
 * The Popover component allows for the display and placement of content in relation to a triggering element.
 * 
 * @slot - The popover content is provided in the default slot.
 * @slot cbp-popover-header - The popover header is placed in this named slot.
 * @slot cbp-popover-actions - Contains the links/buttons for popover.
 */

@Component({
  tag: 'cbp-popover',
  styleUrl: 'cbp-popover.scss',
})
export class CbpPopover {
  @Element() private host: HTMLElement;

  private control: HTMLElement;

  /** Specifies a unique `ID` for the popover, used to wire up the controls and accessibility features. */
  @Prop() uid: string;

  /** When set, specifies that the popover is open */
  @Prop({ reflect: true }) open: boolean;

  /** Specifies the popover height in CSS units (preferably relative units such as rem). */
  @Prop() height: string;

  /** Specifies the popover width in CSS units (preferably relative units such as rem). */
  @Prop() width: string;

  /** sets where the popover will be displayed and where the caret will be placed */
  @Prop({ reflect: true }) position: "top-start" | "top" | "top-end" | "right-start" | "right" | "right-end" | "bottom-start" | "bottom" | "bottom-end" | "left-start" | "left" | "left-end" = "top";
  
  /** sets the popover into a danger state visually */
  @Prop({ reflect: true }) color: "default" | "danger" = 'default';

  /** determines if the popover header will have a close button in render */
  @Prop() headerClose: boolean = false;

  /** Supports adding inline styles as an object */
  @Prop() sx: any = {};

  /** Specifies the context of the component as it applies to the visual design and whether it inverts when light/dark mode is toggled. Default behavior is "light-inverts" and does not have to be specified. */
  @Prop({ reflect: true }) context: "light-inverts" | "light-always" | "dark-inverts" | "dark-always";

  componentDidLoad() {
    setCSSProps(this.host, {
      'height': this.height,
      'width': this.width,
      ...this.sx,
    });

    this.control = document.querySelector(`[aria-controls=${this.host.id}]:not(#${this.host.id} [aria-controls=${this.host.id}])`); 
  }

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

  componentDidRender() {
    !this.control ? this.control = document.querySelector(`[aria-controls=${this.host.id}]:not(#${this.host.id} [aria-controls=${this.host.id}])`): ``; 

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
        onKeyUp={e => this.handleKeyUp(e)}
        role="dialog"
      >
         { this.host.querySelector('[slot=cbp-popover-header]') &&
        <div
          class="cbp-popover-header"
        >
          <slot name="cbp-popover-header"></slot>
          {this.headerClose ? 
            <cbp-button 
              variant="square"
              target-prop="open" 
              controls={this.uid}
              context={getInvertedContext(this.context)}
              accessibility-text="Close Popover"
              sx='{"margin-left":"auto"}'
            >
              <cbp-icon name="circle-xmark"></cbp-icon>
            </cbp-button>
            : ``  
          }
        </div>
        }
        <slot></slot>
        { this.host.querySelector('[slot=cbp-popover-actions]') &&
          <div
            class="cbp-popover-actions-container"
          >
            <slot name="cbp-popover-actions" />
          </div>
        }
      </Host>
    );
  }

}
