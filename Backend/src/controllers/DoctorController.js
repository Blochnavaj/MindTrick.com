import Doctor from "../Model/DoctorModel.js";
import cloudinary from "../Config/cloudinary.js";

// GET Doctor Profile
export const getDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findOne();

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE OR UPDATE Doctor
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

    let imageUrl = doctor?.image || "";

    // If image uploaded
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "doctor_profile",
      });

      imageUrl = result.secure_url;
    }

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
        specializations: JSON.parse(specializations),
        education: JSON.parse(education),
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
      doctor.specializations = JSON.parse(specializations);
      doctor.education = JSON.parse(education);
    }

    await doctor.save();

    res.status(200).json({
      success: true,
      message: "Doctor profile updated successfully",
      doctor,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};