# Accessibility Checklist

- [x] **Every input has a visible label linked with for and id attributes.**  
      All input fields have a visible label, and all labels use the `for` attribute correctly linked to the input’s `id` for proper screen reader support.

- [x] **Error text uses aria-invalid, aria-describedby, and an alert region.**  
      Validation error messages appear in elements referenced by `aria-describedby`, and inputs use `aria-invalid="true"` when invalid. An alert region (e.g. `role="alert"` or `aria-live="assertive"`) ensures errors are announced to assistive technology.

- [x] **Focus moves to the first error on submit.**  
      When the form is submitted with errors, focus is programmatically moved to the first invalid field so users can address issues quickly.

- [x] **Colour alone does not convey meaning; text or icons are also used.**  
      All validation states (such as errors or success) are indicated using clear text or icons in addition to color, ensuring information is accessible to users with color vision deficiencies.

- [x] **All actions are accessible via the Tab key (keyboard accessibility).**  
      Users can navigate the form, checkboxes, and buttons using the Tab key, and all interactive elements are included in the tab order.
