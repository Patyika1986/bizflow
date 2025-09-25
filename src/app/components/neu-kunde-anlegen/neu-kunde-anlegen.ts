import { Component, OnInit, computed, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Header } from '../header/header';

type CustomerType =
  | 'privat_haushalt'
  | 'private_wohnung'
  | 'ferienwohnung'
  | 'airbnb'
  | 'buero'
  | 'kanzlei'
  | 'ladengeschaeft'
  | 'hotel'
  | 'pension'
  | 'gastronomie'
  | 'industrie'
  | 'schule'
  | 'kindergarten'
  | 'universitaet'
  | 'pflegeheim'
  | 'arztpraxis'
  | 'behoerde'
  | 'verwaltung'
  | 'glas'
  | 'neubau'
  | 'fitnessstudio'
  | 'event_locations';

@Component({
  selector: 'app-neu-kunde-anlegen',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Header],
  templateUrl: './neu-kunde-anlegen.html',
  styleUrls: ['./neu-kunde-anlegen.scss'],
})
export class NeuKundeAnlegen implements OnInit {
  form!: FormGroup;

  /** Auswahloptionen gruppiert für das <select> */
  readonly privateTypes: CustomerType[] = ['privat_haushalt','private_wohnung','ferienwohnung','airbnb'];
  readonly businessTypes: CustomerType[] = ['buero','kanzlei','ladengeschaeft','hotel','pension','gastronomie','industrie'];
  readonly publicTypes: CustomerType[] = ['schule','kindergarten','universitaet','pflegeheim','arztpraxis','behoerde','verwaltung'];
  readonly specialTypes: CustomerType[] = ['glas','neubau','fitnessstudio','event_locations'];

  /** Signals für dynamische Sichtbarkeit */
  selectedType = signal<'' | CustomerType>('');
  isPrivate = computed(() => this.privateTypes.includes(this.selectedType() as CustomerType));
  isBusinessOrPublic = computed(() => !!this.selectedType() && !this.isPrivate());

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.buildForm();

    // auf Typ-Änderungen reagieren (UI & Validatoren dynamisch)
    this.form.get('type')!.valueChanges.subscribe((val: '' | CustomerType) => {
      this.selectedType.set(val ?? '');
      this.updateValidatorsForType();
    });

    // initiale Ableitung
    this.selectedType.set(this.form.get('type')!.value);
    this.updateValidatorsForType();
  }

  private buildForm(): void {
    this.form = this.fb.group({
      // Auswahl
      type: [''],

      // Flags (kannst du später für Checkboxen verwenden)
      privat_haushalt: [''],
      private_wohnung: [''],
      ferienwohnung: [''],
      private_bereich: [''],
      airbnb: [''],
      gewerbliche_bereich: [''],
      buero: [''],
      kanzlei: [''],
      ladengeschaeft: [''],
      hotel: [''],
      pension: [''],
      gastronomie: [''],
      industrie: [''],
      oeffentlicher_bereich: [''],
      schule: [''],
      kindergarten: [''],
      universitaet: [''],
      pflegeheim: [''],
      arztpraxis: [''],
      behoerde: [''],
      verwaltung: [''],
      speziele_objekte: [''],
      glas: [''],
      neubau: [''],
      fitnessstudio: [''],
      event_locations: [''],

      // Stammdaten
      vorname: [''],
      nachname: [''],
      ansprechpartner: [''],
      strasse: [''],
      plz: [''],
      stadt: [''],

      // Kontakt
      telefon: [''],
      email: ['', [Validators.email]],
      handy: [''],
      weblink: [''],

      // Start
      startdatum: [''],

      // Rechnung / Firma
      kundennummer: [''],
      steuernummer: [''],     // -> nur bei Firma/Öffentlich sichtbar
      ustid: [''],            // -> nur bei Firma/Öffentlich sichtbar
      rechnungnr: [''],
      lzrvon: [''],
      lzrbis: [''],
      netto: [''],
      mwst: [''],
      gesamt: [''],
      rechausgesstelt: [''],
      datum: [''],
      text: [''],
    });
  }

  /** Dynamische Pflichtfelder je nach Typ */
  private updateValidatorsForType(): void {
    const isBiz = this.isBusinessOrPublic();
    this.setRequiredIf(this.form.get('steuernummer')!, isBiz);
    this.setRequiredIf(this.form.get('ustid')!, isBiz);

    // Beispiel: Privatperson braucht Vor- und Nachname, Firma eher Ansprechpartner (optional)
    this.setRequiredIf(this.form.get('vorname')!, this.isPrivate());
    this.setRequiredIf(this.form.get('nachname')!, this.isPrivate());

    this.form.updateValueAndValidity({ emitEvent: false });
  }

  private setRequiredIf(ctrl: AbstractControl, active: boolean) {
    if (active) {
      const validators = ctrl === this.form.get('email') ? [Validators.required, Validators.email] : [Validators.required];
      ctrl.setValidators(validators);
    } else {
      // optional lassen (keine Pflicht)
      if (ctrl === this.form.get('email')) {
        ctrl.setValidators([Validators.email]);
      } else {
        ctrl.clearValidators();
      }
    }
    ctrl.updateValueAndValidity({ emitEvent: false });
  }

  /** Entfernt leere Werte rekursiv aus dem Payload */
  private compactPayload<T extends Record<string, any>>(obj: T): Partial<T> {
    const out: any = {};
    Object.entries(obj).forEach(([k, v]) => {
      if (v === null || v === undefined) return;

      if (typeof v === 'string') {
        const trimmed = v.trim();
        if (trimmed !== '') out[k] = trimmed;
        return;
      }

      if (Array.isArray(v)) {
        const filtered = v.filter(x => !(x === null || x === undefined || (typeof x === 'string' && x.trim() === '')));
        if (filtered.length) out[k] = filtered;
        return;
      }

      if (typeof v === 'object') {
        const inner = this.compactPayload(v);
        if (Object.keys(inner).length) out[k] = inner;
        return;
      }

      // number/boolean etc.
      out[k] = v;
    });
    return out;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const payload = this.compactPayload(raw);
    console.log('KOMPAKTES PAYLOAD:', payload);
    // -> hier an API senden
  }
}
