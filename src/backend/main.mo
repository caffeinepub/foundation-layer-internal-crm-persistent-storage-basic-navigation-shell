import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";



actor {
  //----------------------
  // Types
  //----------------------
  type Entry = {
    key : Text;
    value : Text;
  };

  type CallStatus = {
    #connected;
    #notConnected;
    #callbackRequired;
  };

  type ConsultancyBooking = {
    slotBooked : Bool;
    slotDateTime : ?Time.Time;
    consultingExpert : ?Text;
    paymentStatus : PaymentStatus;
    paymentAmount : Nat;
  };

  type PaymentStatus = {
    #paid;
    #pending;
  };

  let defaultConsultancyBooking : ConsultancyBooking = {
    slotBooked = false;
    slotDateTime = null;
    consultingExpert = null;
    paymentStatus = #pending;
    paymentAmount = 500;
  };

  let defaultCallStatus = #notConnected;

  type Lead = {
    id : Nat;
    fullName : Text;
    mobileNumber : Text;
    email : Text;
    city : Text;
    createdDate : Time.Time;
    firstCallDate : ?Time.Time;
    firstCallStatus : CallStatus;
    callerName : ?Text;
    callNotes : ?Text;
    medicalReport : MedicalReport;
    webinarTracking : WebinarTracking;
    consultancyBooking : ConsultancyBooking;
  };

  type MedicalReport = {
    reportFormSent : Bool;
    reportsReceived : Bool;
    reviewStatus : ReviewStatus;
  };

  type ReviewStatus = {
    #pending;
    #completed;
  };

  type WebinarTracking = {
    webinarDate : ?Time.Time;
    attendance : AttendanceStatus;
  };

  type AttendanceStatus = {
    #attended;
    #missed;
  };

  type RoleStatus = {
    #active;
    #inactive;
  };

  type UserRole = {
    #superAdmin;
    #programManager;
    #callingExecutive;
    #medicalTeam;
    #consultingExpert;
  };

  type LeadUpdate = {
    leadId : Nat;
    fullName : Text;
    mobileNumber : Text;
    email : Text;
    city : Text;
  };

  type CallUpdate = {
    leadId : Nat;
    firstCallDate : ?Time.Time;
    firstCallStatus : CallStatus;
    callerName : ?Text;
    callNotes : ?Text;
  };

  type MedicalReportUpdate = {
    leadId : Nat;
    reportFormSent : Bool;
    reportsReceived : Bool;
    reviewStatus : ReviewStatus;
  };

  type WebinarTrackingUpdate = {
    leadId : Nat;
    webinarDate : ?Time.Time;
    attendance : AttendanceStatus;
  };

  type ConsultancyBookingUpdate = {
    leadId : Nat;
    slotBooked : Bool;
    slotDateTime : ?Time.Time;
    consultingExpert : ?Text;
    paymentStatus : PaymentStatus;
  };

  type AdminUser = {
    email : Text;
    role : UserRole;
    status : RoleStatus;
  };

  //----------------------
  // Persistent Actor State
  //----------------------
  var nextLeadId = 0;
  var entries = Map.empty<Text, Text>();
  var leads = Map.empty<Nat, Lead>();
  var userRoles = Map.empty<Text, UserRole>();
  var adminUsers = Map.empty<Text, AdminUser>();

  //----------------------
  // Entry APIs (Unchanged)
  //----------------------
  public shared ({ caller }) func createEntry(key : Text, value : Text) : async () {
    if (entries.containsKey(key)) { Runtime.trap("Entry with key '" # key # "' already exists") };
    entries.add(key, value);
  };

  public shared ({ caller }) func updateEntry(key : Text, value : Text) : async () {
    if (not entries.containsKey(key)) { Runtime.trap("Entry with key '" # key # "' does not exist") };
    entries.add(key, value);
  };

  public shared ({ caller }) func deleteEntry(key : Text) : async () {
    if (not entries.containsKey(key)) { Runtime.trap("Entry with key '" # key # "' does not exist") };
    entries.remove(key);
  };

  public query ({ caller }) func getEntry(key : Text) : async Text {
    switch (entries.get(key)) {
      case (null) { Runtime.trap("Entry with key '" # key # "' does not exist") };
      case (?value) { value };
    };
  };

  public query ({ caller }) func getAllEntries() : async [Entry] {
    entries.entries().toArray().map(func((k, v)) { { key = k; value = v } });
  };

  //----------------------
  // Admin User + Role APIs
  //----------------------
  public shared ({ caller }) func setUserRole(email : Text, role : UserRole) : async () {
    userRoles.add(email, role);
  };

  public query ({ caller }) func getUserRole(email : Text) : async ?UserRole {
    userRoles.get(email);
  };

  public shared ({ caller }) func ensureSuperAdmin(email : Text) : async () {
    switch (adminUsers.get(email)) {
      case (null) {
        let newSuperAdmin : AdminUser = {
          email;
          role = #superAdmin;
          status = #active;
        };
        adminUsers.add(email, newSuperAdmin);
      };
      case (?_) {};
    };
  };

  // Create Admin User API (no passwords, always active status).
  public shared ({ caller }) func createAdminUser(email : Text, role : UserRole) : async () {
    if (adminUsers.containsKey(email)) {
      Runtime.trap("Admin user with email " # email # " already exists");
    };
    let newAdminUser : AdminUser = {
      email;
      role;
      status = #active;
    };
    adminUsers.add(email, newAdminUser);
  };

  // Update Admin User Status API.
  public shared ({ caller }) func updateAdminUserStatus(email : Text, status : RoleStatus) : async () {
    switch (adminUsers.get(email)) {
      case (null) {
        Runtime.trap("Admin user with email " # email # " does not exist");
      };
      case (?existingAdminUser) {
        let updatedAdminUser : AdminUser = {
          email = existingAdminUser.email;
          role = existingAdminUser.role;
          status;
        };
        adminUsers.add(email, updatedAdminUser);
      };
    };
  };

  public query ({ caller }) func getAllAdminUsers() : async [AdminUser] {
    adminUsers.values().toArray();
  };

  //----------------------
  // Lead APIs (Extended)
  //----------------------
  public shared ({ caller }) func createLead(fullName : Text, mobileNumber : Text, email : Text, city : Text) : async Nat {
    let leadId = nextLeadId;
    let newLead : Lead = {
      id = leadId;
      fullName;
      mobileNumber;
      email;
      city;
      createdDate = Time.now();
      firstCallStatus = #notConnected;
      firstCallDate = null;
      callerName = null;
      callNotes = null;
      medicalReport = {
        reportFormSent = false;
        reportsReceived = false;
        reviewStatus = #pending;
      };
      webinarTracking = {
        webinarDate = null;
        attendance = #missed;
      };
      consultancyBooking = defaultConsultancyBooking;
    };

    leads.add(leadId, newLead);
    nextLeadId += 1;
    leadId;
  };

  public query ({ caller }) func getLead(id : Nat) : async Lead {
    switch (leads.get(id)) {
      case (null) { Runtime.trap("Lead with ID " # id.toText() # " does not exist") };
      case (?lead) { lead };
    };
  };

  public query ({ caller }) func getAllLeads() : async [Lead] {
    leads.values().toArray();
  };

  public shared ({ caller }) func updateLead(leadUpdate : LeadUpdate) : async () {
    switch (leads.get(leadUpdate.leadId)) {
      case (null) { Runtime.trap("Lead with ID " # leadUpdate.leadId.toText() # " does not exist") };
      case (?existingLead) {
        let updatedLead : Lead = {
          id = existingLead.id;
          fullName = leadUpdate.fullName;
          mobileNumber = leadUpdate.mobileNumber;
          email = leadUpdate.email;
          city = leadUpdate.city;
          createdDate = existingLead.createdDate;
          firstCallDate = existingLead.firstCallDate;
          firstCallStatus = existingLead.firstCallStatus;
          callerName = existingLead.callerName;
          callNotes = existingLead.callNotes;
          medicalReport = existingLead.medicalReport;
          webinarTracking = existingLead.webinarTracking;
          consultancyBooking = existingLead.consultancyBooking;
        };
        leads.add(leadUpdate.leadId, updatedLead);
      };
    };
  };

  public shared ({ caller }) func updateCallStatus(leadId : Nat, status : CallStatus) : async () {
    switch (leads.get(leadId)) {
      case (null) { Runtime.trap("Lead with ID " # leadId.toText() # " does not exist") };
      case (?existingLead) {
        let updatedLead : Lead = {
          id = existingLead.id;
          fullName = existingLead.fullName;
          mobileNumber = existingLead.mobileNumber;
          email = existingLead.email;
          city = existingLead.city;
          createdDate = existingLead.createdDate;
          firstCallStatus = status;
          firstCallDate = existingLead.firstCallDate;
          callerName = existingLead.callerName;
          callNotes = existingLead.callNotes;
          medicalReport = existingLead.medicalReport;
          webinarTracking = existingLead.webinarTracking;
          consultancyBooking = existingLead.consultancyBooking;
        };
        leads.add(leadId, updatedLead);
      };
    };
  };

  public shared ({ caller }) func updateAllCallFields(callUpdate : CallUpdate) : async () {
    switch (leads.get(callUpdate.leadId)) {
      case (null) { Runtime.trap("Lead with ID " # callUpdate.leadId.toText() # " does not exist") };
      case (?existingLead) {
        let updatedLead : Lead = {
          id = existingLead.id;
          fullName = existingLead.fullName;
          mobileNumber = existingLead.mobileNumber;
          email = existingLead.email;
          city = existingLead.city;
          createdDate = existingLead.createdDate;
          firstCallStatus = callUpdate.firstCallStatus;
          firstCallDate = callUpdate.firstCallDate;
          callerName = callUpdate.callerName;
          callNotes = callUpdate.callNotes;
          medicalReport = existingLead.medicalReport;
          webinarTracking = existingLead.webinarTracking;
          consultancyBooking = existingLead.consultancyBooking;
        };
        leads.add(callUpdate.leadId, updatedLead);
      };
    };
  };

  public shared ({ caller }) func updateMedicalReport(medicalUpdate : MedicalReportUpdate) : async () {
    switch (leads.get(medicalUpdate.leadId)) {
      case (null) { Runtime.trap("Lead with ID " # medicalUpdate.leadId.toText() # " does not exist") };
      case (?existingLead) {
        let updatedLead : Lead = {
          id = existingLead.id;
          fullName = existingLead.fullName;
          mobileNumber = existingLead.mobileNumber;
          email = existingLead.email;
          city = existingLead.city;
          createdDate = existingLead.createdDate;
          firstCallDate = existingLead.firstCallDate;
          firstCallStatus = existingLead.firstCallStatus;
          callerName = existingLead.callerName;
          callNotes = existingLead.callNotes;
          medicalReport = {
            reportFormSent = medicalUpdate.reportFormSent;
            reportsReceived = medicalUpdate.reportsReceived;
            reviewStatus = medicalUpdate.reviewStatus;
          };
          webinarTracking = existingLead.webinarTracking;
          consultancyBooking = existingLead.consultancyBooking;
        };
        leads.add(medicalUpdate.leadId, updatedLead);
      };
    };
  };

  public shared ({ caller }) func updateWebinarTracking(webinarUpdate : WebinarTrackingUpdate) : async () {
    switch (leads.get(webinarUpdate.leadId)) {
      case (null) { Runtime.trap("Lead with ID " # webinarUpdate.leadId.toText() # " does not exist") };
      case (?existingLead) {
        let updatedLead : Lead = {
          id = existingLead.id;
          fullName = existingLead.fullName;
          mobileNumber = existingLead.mobileNumber;
          email = existingLead.email;
          city = existingLead.city;
          createdDate = existingLead.createdDate;
          firstCallDate = existingLead.firstCallDate;
          firstCallStatus = existingLead.firstCallStatus;
          callerName = existingLead.callerName;
          callNotes = existingLead.callNotes;
          medicalReport = existingLead.medicalReport;
          webinarTracking = {
            webinarDate = webinarUpdate.webinarDate;
            attendance = webinarUpdate.attendance;
          };
          consultancyBooking = existingLead.consultancyBooking;
        };
        leads.add(webinarUpdate.leadId, updatedLead);
      };
    };
  };

  public shared ({ caller }) func updateConsultancyBooking(bookingUpdate : ConsultancyBookingUpdate) : async () {
    switch (leads.get(bookingUpdate.leadId)) {
      case (null) { Runtime.trap("Lead with ID " # bookingUpdate.leadId.toText() # " does not exist") };
      case (?existingLead) {
        let updatedBooking : ConsultancyBooking = {
          slotBooked = bookingUpdate.slotBooked;
          slotDateTime = bookingUpdate.slotDateTime;
          consultingExpert = bookingUpdate.consultingExpert;
          paymentStatus = bookingUpdate.paymentStatus;
          paymentAmount = 500;
        };
        let updatedLead : Lead = {
          id = existingLead.id;
          fullName = existingLead.fullName;
          mobileNumber = existingLead.mobileNumber;
          email = existingLead.email;
          city = existingLead.city;
          createdDate = existingLead.createdDate;
          firstCallStatus = existingLead.firstCallStatus;
          firstCallDate = existingLead.firstCallDate;
          callerName = existingLead.callerName;
          callNotes = existingLead.callNotes;
          medicalReport = existingLead.medicalReport;
          webinarTracking = existingLead.webinarTracking;
          consultancyBooking = updatedBooking;
        };
        leads.add(bookingUpdate.leadId, updatedLead);
      };
    };
  };

  public query ({ caller }) func getLeadsByConsultancyBookingStatus(slotBooked : Bool) : async [Lead] {
    leads.values().toArray().filter(
      func(lead) { lead.consultancyBooking.slotBooked == slotBooked }
    );
  };

  public query ({ caller }) func getLeadsByCallStatus(status : CallStatus) : async [Lead] {
    leads.values().toArray().filter(
      func(lead) { lead.firstCallStatus == status }
    );
  };
};

