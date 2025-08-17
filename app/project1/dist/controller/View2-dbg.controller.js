sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], function (Controller, MessageToast) {
  "use strict";

  return Controller.extend("project1.controller.View2", {
    onInit: function () {},

    onBack: function () {
      this.getOwnerComponent().getRouter().navTo("RouteView1");
    },

    onDownloadCSV: function () {
      let oTable = this.byId("surveyTable");

      // Get currently displayed table rows
      let aItems = oTable.getItems();
      let aData = aItems.map(item => item.getBindingContext().getObject());

      if (!aData || aData.length === 0) {
        MessageToast.show("No data available to download");
        return;
      }

      // Optional: Fetch role for filename
      let sRole = this.getOwnerComponent().getModel("userInfo")?.getProperty("/role") || "data";
      let sFileName = `survey_data_${sRole}.csv`;

      // CSV Header
      let aCSV = [];
      let headers = [
        "Full Name", "Contact No", "Age Group", "City", "Gender", "Address",
        "Education Level", "Employment Status", "Languages Known",
        "Skills to Learn", "Preferred Learning Mode", "Available Time", "Preferred Work Shift"
      ];
      aCSV.push(headers.join(","));

      // CSV Rows
      aData.forEach(row => {
        aCSV.push([
          row.fullName, row.contactNo, row.ageGroup, row.city, row.gender,
          row.address, row.educationLevel, row.employmentStatus,
          row.languagesKnown, row.skillsToLearn,
          row.preferredLearningMode, row.availableTime, row.preferredWorkShift
        ].map(v => `"${(v || "").toString().trim()}"`).join(","));
      });

      // Create and trigger CSV download
      let csvContent = aCSV.join("\n");
      let blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      let link = document.createElement("a");

      if (navigator.msSaveBlob) {
        navigator.msSaveBlob(blob, sFileName);
      } else {
        let url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", sFileName);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    }
  });
});
