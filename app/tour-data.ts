import activeSystemsPresentation from "../public/images/tour/activesystems/office-presentation.webp";
import activeSystemsPresentationThumb from "../public/images/tour/activesystems/office-presentation-thumb.webp";
import activeSystemsWorkspace from "../public/images/tour/activesystems/workspace.webp";
import activeSystemsWorkspaceThumb from "../public/images/tour/activesystems/workspace-thumb.webp";
import activeSystemsGroup from "../public/images/tour/activesystems/tour-group.webp";
import activeSystemsGroupThumb from "../public/images/tour/activesystems/tour-group-thumb.webp";
import jairosoftBuilding from "../public/images/tour/jairosoft/building.webp";
import jairosoftBuildingThumb from "../public/images/tour/jairosoft/building-thumb.webp";
import jairosoftPresentation from "../public/images/tour/jairosoft/presentation.webp";
import jairosoftPresentationThumb from "../public/images/tour/jairosoft/presentation-thumb.webp";
import jairosoftWorkstations from "../public/images/tour/jairosoft/computer-workstations.webp";
import jairosoftWorkstationsThumb from "../public/images/tour/jairosoft/computer-workstations-thumb.webp";
import jairosoftWorkroom from "../public/images/tour/jairosoft/workroom.webp";
import jairosoftWorkroomThumb from "../public/images/tour/jairosoft/workroom-thumb.webp";
import jairosoftNetwork from "../public/images/tour/jairosoft/network-equipment.webp";
import jairosoftNetworkThumb from "../public/images/tour/jairosoft/network-equipment-thumb.webp";
import central911Fire from "../public/images/tour/central-911/fire-response.webp";
import central911FireThumb from "../public/images/tour/central-911/fire-response-thumb.webp";
import central911RescueEquipment from "../public/images/tour/central-911/rescue-equipment.webp";
import central911RescueEquipmentThumb from "../public/images/tour/central-911/rescue-equipment-thumb.webp";
import central911RescueBriefing from "../public/images/tour/central-911/rescue-briefing.webp";
import central911RescueBriefingThumb from "../public/images/tour/central-911/rescue-briefing-thumb.webp";
import central911Ambulance from "../public/images/tour/central-911/ambulance-equipment.webp";
import central911AmbulanceThumb from "../public/images/tour/central-911/ambulance-equipment-thumb.webp";
import central911Vehicles from "../public/images/tour/central-911/emergency-vehicles.webp";
import central911VehiclesThumb from "../public/images/tour/central-911/emergency-vehicles-thumb.webp";
import pssoEntrance from "../public/images/tour/psso/office-entrance.webp";
import pssoEntranceThumb from "../public/images/tour/psso/office-entrance-thumb.webp";
import pssoGroup from "../public/images/tour/psso/tour-group.webp";
import pssoGroupThumb from "../public/images/tour/psso/tour-group-thumb.webp";
import pssoPresentation from "../public/images/tour/psso/presentation.webp";
import pssoPresentationThumb from "../public/images/tour/psso/presentation-thumb.webp";
import pssoTourBus from "../public/images/tour/psso/tour-bus.webp";
import pssoTourBusThumb from "../public/images/tour/psso/tour-bus-thumb.webp";

export const tourEvents = [
  { time: "7:30 AM", dateTime: "2026-11-24T07:30:00+08:00", title: "Assembly at HCDC Campus", detail: "Meet the tour guides and proceed to the assigned bus.", visit: false },
  { time: "8:00 AM", dateTime: "2026-11-24T08:00:00+08:00", title: "Departure for company visits", detail: "The day tour begins.", visit: false },
  { time: "9:00 AM", dateTime: "2026-11-24T09:00:00+08:00", title: "ActiveSystems Software, Inc.", detail: "Company visit", visit: true },
  { time: "12:00 PM", dateTime: "2026-11-24T12:00:00+08:00", title: "Lunch at Buffet 101", detail: "International Cuisine, SM Lanang", visit: false },
  { time: "2:00 PM", dateTime: "2026-11-24T14:00:00+08:00", title: "Jairosoft, Inc.", detail: "Company visit", visit: true },
  { time: "3:30 PM", dateTime: "2026-11-24T15:30:00+08:00", title: "Davao City Central Communication & Emergency Response Center", detail: "Central 911 visit", visit: true },
  { time: "4:00 PM", dateTime: "2026-11-24T16:00:00+08:00", title: "Public Safety & Security Office", detail: "PSSO visit", visit: true },
  { time: "5:00 PM", dateTime: "2026-11-24T17:00:00+08:00", title: "Return to HCDC Campus", detail: "End of tour and drop-off", visit: false },
];

export const activeSystemsPhotos = [
  {
    src: activeSystemsPresentation, thumbnail: activeSystemsPresentationThumb,
    alt: "Students listening to a speaker in the ActiveSystems office.",
    caption: "Inside the office",
  },
  {
    src: activeSystemsWorkspace, thumbnail: activeSystemsWorkspaceThumb,
    alt: "Students gathered beside workstations at the ActiveSystems office.",
    caption: "A look at the workspace",
  },
  {
    src: activeSystemsGroup, thumbnail: activeSystemsGroupThumb,
    alt: "The educational tour group gathered inside a building.",
    caption: "The tour group",
  },
];

export const jairosoftPhotos = [
  { src: jairosoftBuilding, thumbnail: jairosoftBuildingThumb, alt: "The Jairosoft building with its name on the blue glass exterior.", caption: "Jairosoft building", position: "center 30%" },
  { src: jairosoftPresentation, thumbnail: jairosoftPresentationThumb, alt: "Students listening to a speaker during the Jairosoft visit.", caption: "The presentation", position: "center 65%" },
  { src: jairosoftWorkstations, thumbnail: jairosoftWorkstationsThumb, alt: "Rows of computer workstations in a room at Jairosoft.", caption: "Computer workstations", position: "center 65%" },
  { src: jairosoftWorkroom, thumbnail: jairosoftWorkroomThumb, alt: "Tables and chairs in a room at Jairosoft.", caption: "A look around the workspace", position: "center 65%" },
  { src: jairosoftNetwork, thumbnail: jairosoftNetworkThumb, alt: "Network equipment and computers arranged on tables at Jairosoft.", caption: "Networking equipment", position: "center 65%" },
];

export const central911Photos = [
  { src: central911Fire, thumbnail: central911FireThumb, alt: "A speaker addresses the tour group in front of Central 911 fire trucks.", caption: "Fire response vehicles" },
  { src: central911RescueEquipment, thumbnail: central911RescueEquipmentThumb, alt: "Rescue personnel show equipment to students during the Central 911 visit.", caption: "Rescue equipment", position: "center 55%" },
  { src: central911RescueBriefing, thumbnail: central911RescueBriefingThumb, alt: "A rescue team member speaks to the tour group near the urban search and rescue office.", caption: "Urban search and rescue briefing", position: "center 60%" },
  { src: central911Ambulance, thumbnail: central911AmbulanceThumb, alt: "An emergency responder shows the group equipment inside an ambulance.", caption: "Inside an ambulance", position: "center 50%" },
  { src: central911Vehicles, thumbnail: central911VehiclesThumb, alt: "Students and responders stand near ambulances at the Central 911 facility.", caption: "Emergency response vehicles", position: "center 55%" },
];

export const pssoPhotos = [
  { src: pssoEntrance, thumbnail: pssoEntranceThumb, alt: "The entrance to the Public Safety and Security Office.", caption: "PSSO entrance", position: "center 50%" },
  { src: pssoGroup, thumbnail: pssoGroupThumb, alt: "Students gathered around a conference table during the PSSO visit.", caption: "The tour group", position: "center 55%" },
  { src: pssoPresentation, thumbnail: pssoPresentationThumb, alt: "Students watching a presentation projected in a meeting room.", caption: "The presentation", position: "center 55%" },
  { src: pssoTourBus, thumbnail: pssoTourBusThumb, alt: "A student walking beside the tour bus in the evening.", caption: "The tour bus", position: "center 65%" },
];
