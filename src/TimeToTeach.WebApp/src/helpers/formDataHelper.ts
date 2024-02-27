import dayjs, { Dayjs } from 'dayjs';

export function objectToFormData(obj: any) {
  const formData = new FormData();

  appendFormData(formData, obj);

  return formData;
}

function appendFormData(
  formData: FormData,
  data: any,
  root: string | null = null,
) {
  root = root || '';

  if (data instanceof File) {
    formData.append(root, data);
  } else if (Array.isArray(data)) {
    for (let i = 0; i < data.length; i++) {
      if (data[i] instanceof File) {
        appendFormData(formData, data[i], root);
      } else {
        appendFormData(formData, data[i], `${root}[${i}]`);
      }
    }
  } else if (typeof data === 'object' && data) {
    for (const key in data) {
      // eslint-disable-next-line no-prototype-builtins
      if (data.hasOwnProperty(key)) {
        const dataProp = data[key];

        if (root === '') {
          if (dayjs.isDayjs(dataProp)) {
            appendFormData(formData, dataProp.formatDateOnly(), key);
          } else {
            appendFormData(formData, dataProp, key);
          }
        } else {
          if (dayjs.isDayjs(dataProp)) {
            appendFormData(
              formData,
              dataProp.formatDateOnly(),
              `${root}.${key}`,
            );
          } else {
            appendFormData(formData, dataProp, `${root}.${key}`);
          }
        }
      }
    }
  } else {
    if (data !== null && typeof data !== 'undefined') {
      formData.append(root, data);
    }
  }
}
