sap.ui.define([
    "sap/ui/core/mvc/Controller",
      "sap/m/MessageToast",
      "sap/m/MessageBox"
], (Controller,MessageToast, MessageBox) => {
    "use strict";

    return Controller.extend("project1.controller.View1", {
        onInit() {
        },
        onSubmit: async function () {
            const oView = this.getView();

            // Collect values from inputs
            const fullName = oView.byId("fullName").getValue();
            const contactNo = oView.byId("contactNo").getValue();
            const ageGroup = oView.byId("ageGroup").getSelectedKey();
            const city = oView.byId("city").getSelectedKey();
            const gender = oView.byId("genderGroup").getSelectedButton()?.getText() || "";
            const address = oView.byId("address").getValue();
            const educationLevel = oView.byId("educationLevel").getSelectedKey();
            const employmentStatus = oView.byId("employmentStatus").getSelectedKey();
            const preferredLearningMode = oView.byId("preferredLearningMode").getSelectedKey();
            const availableTime = oView.byId("availableTime").getDateValue()?.toISOString().substring(11, 19);
            const preferredWorkShift = oView.byId("preferredWorkShift").getSelectedKey();

            // Collect selected skills
            const skillsToLearn = oView.byId("skillsToLearn").getSelectedItems().map(item => item.getText());

            // Collect selected languages
            const selectedLanguages = [];
            ["langBangla", "langChakma", "langMarma", "langSadri", "langRohingya"].forEach(id => {
                const checkbox = oView.byId(id);
                if (checkbox.getSelected()) {
                    selectedLanguages.push(checkbox.getText());
                }
            });

            // Validate mandatory fields
            if (!fullName || !ageGroup || !city || !gender) {
                MessageBox.error("Please fill all mandatory fields: Full Name, Age Group, City, and Gender.");
                return;
            }

            // Optional: Validate contact number length
            if (contactNo && contactNo.length > 10) {
                MessageBox.error("Contact Number must not exceed 10 digits.");
                return;
            }

            // Prepare payload
            const payload = {
                fullName,
                contactNo,
                ageGroup,
                city,
                gender,
                address,
                educationLevel,
                employmentStatus,
                languagesKnown: selectedLanguages.join(", "),
                skillsToLearn: skillsToLearn.join(", "),
                preferredLearningMode,
                availableTime,
                preferredWorkShift
            };
            
            var oModel = this.getView().getModel();
            var oListBinding = oModel.bindList("/survey");
            if (!oModel) {
                MessageBox.error("No OData model found on the view. Configure the model or adjust code.");
                return;
              }
            try {
                const oContext = await oListBinding.create(payload,true);
                
                MessageToast.show("Registration submitted successfully!");
                this._clearFormFields();
            } catch (err) {
                let errorMessage = "Error submitting registration.";
                 // CAP returns 403 for unauthorized
                if (err.status === 401 || err.status === 403) {
                    errorMsg = "Unauthorized: You do not have permission to submit.";
                }

                else if (err && err.message) {
                    errorMessage = err.message;
                } else if (err.response && err.response.body) {
                    try {
                        const errorBody = JSON.parse(err.response.body);
                        errorMessage = errorBody.error?.message || errorMessage;
                    } catch (e) {
                        // fallback if parsing fails
                    }
                }

                MessageBox.error(errorMessage);
                this._clearFormFields();
            }
            
            
        },

      _clearFormFields: function () {
              const oView = this.getView();

              const fieldResetMap = {
                input: ["fullName", "contactNo", "address"],
                select: ["ageGroup", "city", "educationLevel", "employmentStatus", "preferredLearningMode", "preferredWorkShift"],
                date: ["availableTime"],
                radioGroup: "genderGroup",
                multiSelect: "skillsToLearn",
                checkboxes: ["langBangla", "langChakma", "langMarma", "langSadri", "langRohingya"]
              };

              fieldResetMap.input.forEach(id => {
                const field = oView.byId(id);
                if (field) field.setValue("");
              });

              fieldResetMap.select.forEach(id => {
                const field = oView.byId(id);
                if (field) field.setSelectedKey("");
              });

              fieldResetMap.date.forEach(id => {
                const field = oView.byId(id);
                if (field) field.setDateValue(null);
              });

              const radioGroup = oView.byId(fieldResetMap.radioGroup);
              if (radioGroup) radioGroup.setSelectedIndex(-1);

              const multiSelect = oView.byId(fieldResetMap.multiSelect);
              if (multiSelect) multiSelect.setSelectedItems([]);

              fieldResetMap.checkboxes.forEach(id => {
                const checkbox = oView.byId(id);
                if (checkbox) checkbox.setSelected(false);
              });
        },
        onNext:function(){
          this.getOwnerComponent().getRouter().navTo("RouteView2");
        }
    });
});
