import Doctor from "../Model/DoctorModel.js";

// GET Doctor Profile
export const getDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findOne();

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json(doctor);
  } catch (error) {
    console.log("GET ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};


// CREATE / UPDATE Doctor
export const updateDoctor = async (req, res) => {
  try {
    const {
      name,
      designation,
      experience,
      fee,
      languages,
      availability,
      about1,
      about2,
      phone,
      email,
      location,
      specializations,
      education,
    } = req.body;

    let doctor = await Doctor.findOne();

    // ✅ keep old image if not uploaded
    let imageUrl = doctor?.image || "";

    // ✅ multer-storage-cloudinary already uploads
    if (req.file) {
      imageUrl = req.file.path;
    }

    // ✅ safe parse function
    const safeParse = (str, fallback = []) => {
      try {
        if (!str || str === "undefined" || str === "null") {
          return fallback;
        }
        return JSON.parse(str);
      } catch (err) {
        console.log("JSON parse error:", err);
        return fallback;
      }
    };

    const parsedSpecializations = safeParse(specializations, []);
    const parsedEducation = safeParse(education, []);

    if (!doctor) {
      doctor = new Doctor({
        name,
        designation,
        experience,
        fee,
        languages,
        availability,
        about1,
        about2,
        phone,
        email,
        location,
        image: imageUrl,
        specializations: parsedSpecializations,
        education: parsedEducation,
      });
    } else {
      doctor.name = name;
      doctor.designation = designation;
      doctor.experience = experience;
      doctor.fee = fee;
      doctor.languages = languages;
      doctor.availability = availability;
      doctor.about1 = about1;
      doctor.about2 = about2;
      doctor.phone = phone;
      doctor.email = email;
      doctor.location = location;
      doctor.image = imageUrl;
      doctor.specializations = parsedSpecializations;
      doctor.education = parsedEducation;
    }

    await doctor.save();

    res.status(200).json({
      success: true,
      message: "Doctor profile updated successfully",
      doctor,
    });

  } catch (error) {
    console.log("UPDATE ERROR:", error);
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    res.status(500).json({
      message: error.message,
    });
  }
};