import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  OnInit,
  computed,
  inject,
  input,
  booleanAttribute,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Directionality } from '@angular/cdk/bidi';
import { AmagIconDefinition } from './icon-definition';

@Component({
  selector: 'amag-icon',
  templateUrl: 'icon.html',
  styleUrl: 'icon.css',
  imports: [],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'amaglib-icon-host',
    'role': 'img',
  },
})
export class AmagIcon implements OnInit {
  readonly icon = input.required<AmagIconDefinition>();
  readonly mirrorInRtl = input(false, { transform: booleanAttribute });

  private readonly _directionality = inject(Directionality);
  private readonly _sanitizer = inject(DomSanitizer);

  protected isRtl = false;

  readonly iconSvg = computed((): SafeHtml => {
    return this._sanitizer.bypassSecurityTrustHtml(this.icon().data);
  });

  ngOnInit(): void {
    this.isRtl = this._directionality.value === 'rtl';
  }
}
