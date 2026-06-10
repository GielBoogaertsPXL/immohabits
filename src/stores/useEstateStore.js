import { defineStore } from 'pinia';

export const useEstateStore = defineStore('pand', () => {
  function getPandId(pand) {
    if (!pand) return null;
    return (
      pand.reportId || pand.ReportId || pand.id || pand.Id || pand.pandId || pand.PandId || null
    );
  }

  function getPandName(pand) {
    if (!pand) return 'Onbekend pand';
    return (
      pand.propertyName ||
      pand.PropertyName ||
      pand.naam ||
      pand.Naam ||
      pand.name ||
      pand.Name ||
      pand.title ||
      pand.Title ||
      'Onbekend pand'
    );
  }

  function getPandDescription(pand) {
    if (!pand) return '';
    return (
      pand.propertyDescription ||
      pand.PropertyDescription ||
      pand.beschrijving ||
      pand.Beschrijving ||
      pand.description ||
      pand.Description ||
      ''
    );
  }

  function getPandStreet(pand) {
    if (!pand) return '';
    return (
      pand.propertyStreet ||
      pand.PropertyStreet ||
      pand.adres ||
      pand.Adres ||
      pand.address ||
      pand.Address ||
      pand.street ||
      pand.Street ||
      ''
    );
  }

  function getPandHouseNumber(pand) {
    if (!pand) return '';
    return (
      pand.propertyHouseNumber ||
      pand.PropertyHouseNumber ||
      pand.houseNumber ||
      pand.HouseNumber ||
      pand.huisnummer ||
      pand.Huisnummer ||
      ''
    );
  }

  function getPandBox(pand) {
    if (!pand) return '';
    return pand.propertyBox || pand.PropertyBox || pand.box || pand.Box || '';
  }

  function getPandPostalCode(pand) {
    if (!pand) return '';
    return (
      pand.postalCode ||
      pand.PostalCode ||
      pand.postcode ||
      pand.Postcode ||
      pand.propertyPostalCode ||
      pand.PropertyPostalCode ||
      ''
    );
  }

  function getPandCity(pand) {
    if (!pand) return '';
    return (
      pand.city ||
      pand.City ||
      pand.stad ||
      pand.Stad ||
      pand.cityName ||
      pand.CityName ||
      pand.propertyCityName ||
      pand.PropertyCityName ||
      ''
    );
  }

  function getPandAddress(pand) {
    const parts = [];
    const street = getPandStreet(pand);
    const houseNumber = getPandHouseNumber(pand);
    const box = getPandBox(pand);
    if (street) parts.push(street);
    if (houseNumber) parts.push(houseNumber);
    if (box) parts.push(`bus ${box}`);
    return parts.join(' ');
  }

  function getPandLocation(pand) {
    return [getPandPostalCode(pand), getPandCity(pand)].filter(Boolean).join(' ');
  }

  function getPandDate(pand) {
    if (!pand) return '';
    const raw =
      pand.reportCreatedDate ||
      pand.ReportCreatedDate ||
      pand.createdAt ||
      pand.CreatedAt ||
      pand.datum ||
      pand.Datum ||
      pand.date ||
      pand.Date ||
      '';
    if (!raw) return '';
    try {
      const date = new Date(raw);
      if (!isNaN(date.getTime())) return date.toLocaleDateString('nl-BE');
    } catch {
      /* intentionally empty */
    }
    return String(raw);
  }

  return {
    getPandId,
    getPandName,
    getPandDescription,
    getPandStreet,
    getPandHouseNumber,
    getPandBox,
    getPandPostalCode,
    getPandCity,
    getPandAddress,
    getPandLocation,
    getPandDate,
  };
});
