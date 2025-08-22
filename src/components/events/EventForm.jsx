import Input from '../ui/Input';
import Button from '../ui/Button';

const EventForm = ({ formData, onChange, onSubmit, buttonText = "Create Event", isLoading }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <Input
        label="Event Title"
        name="title"
        value={formData.title}
        onChange={onChange}
        placeholder="e.g. Annual Tech Conference"
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={onChange}
          rows="4"
          placeholder="Describe your event..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Input
          label="Date & Time"
          name="date"
          type="datetime-local"
          value={formData.date}
          onChange={onChange}
        />

        <Input
          label="Location"
          name="location"
          value={formData.location}
          onChange={onChange}
          placeholder="e.g. Nairobi, Kenya"
        />
      </div>

      <div className="flex justify-end">
        <Button type="submit" isLoading={isLoading}>
          {buttonText}
        </Button>
      </div>
    </form>
  );
};

export default EventForm;